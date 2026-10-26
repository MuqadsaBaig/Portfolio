import { HttpClient } from '@angular/common/http';
import { Component, OnInit, computed, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ContentStatus, ProjectRecord } from '@portfolio/shared';
import { finalize } from 'rxjs';
import { AuthService } from '../core/auth.service';
import { environment } from '../../environments/environment';

interface ContentBlock {
  id: string; kind: string; title: string; slug: string; data: Record<string, unknown>;
  status: ContentStatus; order: number;
}
@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <main id="main-content" class="dashboard shell">
      <header class="dashboard-head"><div><span class="admin-label">Content operations</span><h1>Portfolio admin</h1></div><button class="button ghost" (click)="logout()">Sign out</button></header>
      <nav class="admin-tabs" aria-label="Admin sections">@for (tab of tabs; track tab) { <button [class.active]="activeTab() === tab" (click)="selectTab(tab)">{{ tab }}</button> }</nav>
      @if (loading()) { <div class="loading-state" role="status"><i></i><p>Loading portfolio content…</p></div> }
      @else if (error()) { <div class="empty-state"><strong>Something needs attention.</strong><p>{{ error() }}</p><button (click)="refresh()">Try again</button></div> }
      @else if (activeTab() === 'Projects') {
        <section class="admin-list">
          <div class="admin-list-head"><div><h2>Projects</h2><p>Create, edit, order, publish, and remove public work.</p></div><button class="button primary" (click)="openNewProject()">New project</button></div>
          @if (projectEditor()) {
            <form class="editor-panel" [formGroup]="projectForm" (ngSubmit)="saveProject()">
              <div class="editor-title"><div><span>{{ editingProjectId() ? 'Edit record' : 'Create record' }}</span><h3>Project details</h3></div><button type="button" (click)="closeProjectEditor()">Close ×</button></div>
              <div class="editor-grid">
                <label>Title<input formControlName="title"></label><label>Slug<input formControlName="slug" placeholder="project-slug"></label>
                <label>Eyebrow<input formControlName="eyebrow" placeholder="Category · 01"></label><label>Category<select formControlName="category"><option value="platform">Platform</option><option value="ai">AI</option><option value="full-stack">Full stack</option></select></label>
                <label class="wide">Summary<textarea formControlName="summary" rows="3"></textarea></label><label class="wide">Problem<textarea formControlName="problem" rows="3"></textarea></label>
                <label class="wide">Contributions <span>one per line</span><textarea formControlName="contribution" rows="5"></textarea></label>
                <label class="wide">Technologies <span>comma separated</span><input formControlName="technologies"></label>
                <label class="wide">Architecture steps <span>comma separated</span><input formControlName="architecture"></label>
                <label class="wide">Project image <span>JPG, PNG, WebP, or AVIF · max 5 MB</span><input type="file" accept="image/jpeg,image/png,image/webp,image/avif" (change)="uploadImage($event)"></label>
                <label class="wide">Image URL<input formControlName="imageUrl" placeholder="Upload an image or enter an authorized URL"></label>
                @if (uploadMessage()) { <p class="upload-message wide" [class.error]="uploadError()">{{ uploadMessage() }}</p> }
                <label>Accent color<input formControlName="accent" type="color"></label><label>Order<input formControlName="order" type="number"></label>
                <label>Status<select formControlName="status"><option value="draft">Draft</option><option value="published">Published</option></select></label>
              </div>
              @if (saveError()) { <p class="form-message error">{{ saveError() }}</p> }
              <button class="button primary" [disabled]="saving()">{{ saving() ? 'Saving…' : 'Save project' }}</button>
            </form>
          }
          @for (project of projects(); track project.id) {
            <article><div class="project-dot" [style.background]="project.accent"></div><div><strong>{{ project.title }}</strong><span>{{ project.category }} · {{ project.technologies.length }} technologies</span></div><span class="status" [class.published]="project.status === published">{{ project.status }}</span><div class="admin-actions"><button (click)="editProject(project)">Edit</button><button (click)="toggleStatus(project)">{{ project.status === published ? 'Unpublish' : 'Publish' }}</button><button class="danger" (click)="deleteProject(project)">Delete</button></div></article>
          } @empty { <div class="empty-state"><strong>No database projects yet.</strong><p>Create the first managed project. Verified portfolio seed content remains visible on the public site.</p></div> }
        </section>
      } @else {
        <section class="admin-list">
          <div class="admin-list-head"><div><h2>{{ activeTab() }}</h2><p>Manage structured {{ activeKind() }} content.</p></div><button class="button primary" (click)="openNewContent()">New item</button></div>
          @if (contentEditor()) {
            <form class="editor-panel" [formGroup]="contentForm" (ngSubmit)="saveContent()">
              <div class="editor-title"><div><span>{{ editingContentId() ? 'Edit record' : 'Create record' }}</span><h3>{{ activeTab() }} item</h3></div><button type="button" (click)="contentEditor.set(false)">Close ×</button></div>
              <div class="editor-grid">
                <label>Title<input formControlName="title"></label><label>Slug<input formControlName="slug"></label>
                <label class="wide">Structured data <span>valid JSON</span><textarea formControlName="data" rows="9" spellcheck="false"></textarea></label>
                <label>Order<input type="number" formControlName="order"></label><label>Status<select formControlName="status"><option value="draft">Draft</option><option value="published">Published</option></select></label>
              </div>
              @if (saveError()) { <p class="form-message error">{{ saveError() }}</p> }
              <button class="button primary" [disabled]="saving()">{{ saving() ? 'Saving…' : 'Save item' }}</button>
            </form>
          }
          @for (item of contentItems(); track item.id) {
            <article><div class="project-dot"></div><div><strong>{{ item.title }}</strong><span>{{ item.slug }} · order {{ item.order }}</span></div><span class="status" [class.published]="item.status === published">{{ item.status }}</span><div class="admin-actions"><button (click)="editContent(item)">Edit</button><button (click)="toggleContent(item)">{{ item.status === published ? 'Unpublish' : 'Publish' }}</button><button class="danger" (click)="deleteContent(item)">Delete</button></div></article>
          } @empty { <div class="empty-state"><strong>No {{ activeKind() }} content yet.</strong><p>Create a structured item when you’re ready to move this section from the verified frontend seed into the CMS.</p></div> }
        </section>
      }
    </main>
  `,
})
export class DashboardComponent implements OnInit {
  readonly tabs = ['Projects', 'Profile', 'Skills', 'Experience', 'Education', 'Articles'];
  readonly activeTab = signal('Projects');
  readonly activeKind = computed(() => ({ Profile: 'profile', Skills: 'skill', Experience: 'experience', Education: 'education', Articles: 'article' }[this.activeTab()] ?? ''));
  readonly projects = signal<ProjectRecord[]>([]); readonly contentItems = signal<ContentBlock[]>([]);
  readonly loading = signal(true); readonly error = signal(''); readonly saveError = signal(''); readonly saving = signal(false);
  readonly uploading = signal(false); readonly uploadMessage = signal(''); readonly uploadError = signal(false);
  readonly projectEditor = signal(false); readonly contentEditor = signal(false);
  readonly editingProjectId = signal<string | null>(null); readonly editingContentId = signal<string | null>(null);
  readonly published = ContentStatus.Published; private readonly baseUrl = `${environment.apiUrl}/admin`;
  readonly projectForm; readonly contentForm;

  constructor(private readonly http: HttpClient, private readonly auth: AuthService, private readonly router: Router, fb: FormBuilder) {
    this.projectForm = fb.nonNullable.group({
      title: ['', [Validators.required, Validators.minLength(2)]], slug: ['', [Validators.required, Validators.pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)]],
      eyebrow: ['', Validators.required], category: ['platform' as 'platform' | 'ai' | 'full-stack', Validators.required],
      summary: ['', [Validators.required, Validators.minLength(20)]], problem: ['', [Validators.required, Validators.minLength(20)]],
      contribution: ['', Validators.required], technologies: ['', Validators.required], architecture: [''], imageUrl: [''], accent: ['#b9f34a', Validators.required],
      order: [0, Validators.required], status: [ContentStatus.Draft, Validators.required],
    });
    this.contentForm = fb.nonNullable.group({ title: ['', Validators.required], slug: ['', [Validators.required, Validators.pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)]], data: ['{\n  "body": ""\n}', Validators.required], order: [0, Validators.required], status: [ContentStatus.Draft, Validators.required] });
  }

  ngOnInit() { this.loadProjects(); }
  refresh() { this.activeTab() === 'Projects' ? this.loadProjects() : this.loadContent(); }
  selectTab(tab: string) { this.activeTab.set(tab); this.error.set(''); this.projectEditor.set(false); this.contentEditor.set(false); tab === 'Projects' ? this.loadProjects() : this.loadContent(); }
  loadProjects() { this.loading.set(true); this.error.set(''); this.http.get<ProjectRecord[]>(`${this.baseUrl}/projects`).subscribe({ next: (items) => { this.projects.set(items); this.loading.set(false); }, error: () => { this.error.set('Check the API connection and admin session.'); this.loading.set(false); } }); }
  loadContent() { this.loading.set(true); this.error.set(''); this.http.get<ContentBlock[]>(`${this.baseUrl}/content?kind=${this.activeKind()}`).subscribe({ next: (items) => { this.contentItems.set(items); this.loading.set(false); }, error: () => { this.error.set('Check the API connection and admin session.'); this.loading.set(false); } }); }
  openNewProject() { this.editingProjectId.set(null); this.projectForm.reset({ title: '', slug: '', eyebrow: '', category: 'platform', summary: '', problem: '', contribution: '', technologies: '', architecture: '', imageUrl: '', accent: '#b9f34a', order: this.projects().length + 1, status: ContentStatus.Draft }); this.projectEditor.set(true); }
  editProject(item: ProjectRecord) { this.editingProjectId.set(item.id); this.projectForm.reset({ ...item, imageUrl: item.imageUrl ?? '', contribution: item.contribution.join('\n'), technologies: item.technologies.join(', '), architecture: item.architecture?.join(', ') ?? '' }); this.projectEditor.set(true); }
  closeProjectEditor() { this.projectEditor.set(false); this.saveError.set(''); }
  saveProject() {
    this.projectForm.markAllAsTouched(); if (this.projectForm.invalid || this.saving()) { this.saveError.set('Complete every required field with valid values.'); return; }
    const raw = this.projectForm.getRawValue(); const payload = { ...raw, imageUrl: raw.imageUrl || null, contribution: raw.contribution.split('\n').map((v) => v.trim()).filter(Boolean), technologies: raw.technologies.split(',').map((v) => v.trim()).filter(Boolean), architecture: raw.architecture.split(',').map((v) => v.trim()).filter(Boolean) };
    const id = this.editingProjectId(); const request = id ? this.http.patch<ProjectRecord>(`${this.baseUrl}/projects/${id}`, payload) : this.http.post<ProjectRecord>(`${this.baseUrl}/projects`, payload);
    this.saving.set(true); this.saveError.set(''); request.pipe(finalize(() => this.saving.set(false))).subscribe({ next: () => { this.projectEditor.set(false); this.loadProjects(); }, error: () => this.saveError.set('The project could not be saved. Check for a duplicate slug and review the fields.') });
  }
  toggleStatus(project: ProjectRecord) { const status = project.status === ContentStatus.Published ? ContentStatus.Draft : ContentStatus.Published; this.http.patch<ProjectRecord>(`${this.baseUrl}/projects/${project.id}`, { status }).subscribe({ next: (updated) => this.projects.update((items) => items.map((item) => item.id === updated.id ? updated : item)), error: () => this.error.set('The publish state could not be updated.') }); }
  deleteProject(project: ProjectRecord) { if (!confirm(`Delete ${project.title}? This cannot be undone.`)) return; this.http.delete(`${this.baseUrl}/projects/${project.id}`).subscribe({ next: () => this.projects.update((items) => items.filter((item) => item.id !== project.id)), error: () => this.error.set('The project could not be deleted.') }); }
  uploadImage(event: Event) {
    const input = event.target as HTMLInputElement; const file = input.files?.[0];
    if (!file || this.uploading()) return;
    const body = new FormData(); body.append('file', file);
    this.uploading.set(true); this.uploadError.set(false); this.uploadMessage.set('Uploading image…');
    this.http.post<{ url: string }>(`${this.baseUrl}/uploads`, body).pipe(finalize(() => this.uploading.set(false))).subscribe({
      next: ({ url }) => { this.projectForm.controls.imageUrl.setValue(/^https?:\/\//.test(url) ? url : `${environment.apiUrl.replace(/\/api\/?$/, '')}${url}`); this.uploadMessage.set('Image uploaded and attached.'); input.value = ''; },
      error: () => { this.uploadError.set(true); this.uploadMessage.set('Upload failed. Check the file type, size, and API connection.'); },
    });
  }
  openNewContent() { this.editingContentId.set(null); this.contentForm.reset({ title: '', slug: '', data: '{\n  "body": ""\n}', order: this.contentItems().length + 1, status: ContentStatus.Draft }); this.saveError.set(''); this.contentEditor.set(true); }
  editContent(item: ContentBlock) { this.editingContentId.set(item.id); this.contentForm.reset({ title: item.title, slug: item.slug, data: JSON.stringify(item.data, null, 2), order: item.order, status: item.status }); this.saveError.set(''); this.contentEditor.set(true); }
  saveContent() {
    this.contentForm.markAllAsTouched(); if (this.contentForm.invalid || this.saving()) return;
    let data: Record<string, unknown>; try { data = JSON.parse(this.contentForm.controls.data.value) as Record<string, unknown>; } catch { this.saveError.set('Structured data must be valid JSON.'); return; }
    const raw = this.contentForm.getRawValue(); const payload = { title: raw.title, slug: raw.slug, data, order: raw.order, status: raw.status, kind: this.activeKind() };
    const id = this.editingContentId(); const request = id ? this.http.patch<ContentBlock>(`${this.baseUrl}/content/${id}`, payload) : this.http.post<ContentBlock>(`${this.baseUrl}/content`, payload);
    this.saving.set(true); request.pipe(finalize(() => this.saving.set(false))).subscribe({ next: () => { this.contentEditor.set(false); this.loadContent(); }, error: () => this.saveError.set('The item could not be saved. Check the slug and data.') });
  }
  toggleContent(item: ContentBlock) { const status = item.status === ContentStatus.Published ? ContentStatus.Draft : ContentStatus.Published; this.http.patch<ContentBlock>(`${this.baseUrl}/content/${item.id}`, { status }).subscribe({ next: (updated) => this.contentItems.update((items) => items.map((value) => value.id === updated.id ? updated : value)), error: () => this.error.set('The publish state could not be updated.') }); }
  deleteContent(item: ContentBlock) { if (!confirm(`Delete ${item.title}? This cannot be undone.`)) return; this.http.delete(`${this.baseUrl}/content/${item.id}`).subscribe({ next: () => this.contentItems.update((items) => items.filter((value) => value.id !== item.id)), error: () => this.error.set('The item could not be deleted.') }); }
  logout() { this.auth.logout(); void this.router.navigateByUrl('/admin/login'); }
}
