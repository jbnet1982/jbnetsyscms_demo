import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { 
  CardModule, GridModule, TableModule, ButtonModule, BadgeModule, 
  ModalModule, FormModule, NavModule, AccordionModule, SharedModule, 
  TooltipModule, AvatarModule, ProgressModule, DropdownModule 
} from '@coreui/angular';

import { IconModule } from '@coreui/icons-angular';

import { 
  cilPencil, cilFolder, cilGraph, cilSettings, cilArrowLeft, cilCloudDownload, 
  cilPlus, cilSearch, cilUser, cilSpeedometer, cilTags, cilCommentSquare, 
  cilImage, cilTrash, cilExternalLink, cilSave, cilOptions, cilList, 
  cilCloudUpload, cilChartLine, cilChartPie, cilShareAlt, cilLink, cilPeople,
  cilUserPlus, cilLockLocked, cilEnvelopeOpen, cilPen
} from '@coreui/icons';

interface INavData {
  name?: string;
  url?: string;
  iconComponent?: any;
  children?: INavData[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, RouterModule, ReactiveFormsModule,
    CardModule, GridModule, TableModule, ButtonModule, BadgeModule, 
    ModalModule, FormModule, IconModule, NavModule, AccordionModule, 
    SharedModule, TooltipModule, AvatarModule, ProgressModule, DropdownModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {

  icons: any = { 
    'cil-pencil': cilPencil, 'cil-folder': cilFolder, 'cil-graph': cilGraph, 'cil-settings': cilSettings,
    cilArrowLeft, cilCloudDownload, cilPlus, cilSearch, cilUser, cilSpeedometer, 
    cilTags, cilCommentSquare, cilImage, cilTrash, cilExternalLink, cilSave, 
    cilOptions, cilList, cilCloudUpload, cilChartLine, cilChartPie, cilShareAlt,
    cilLink, cilPeople, cilUserPlus, cilLockLocked, cilEnvelopeOpen, cilPen
  };

  public navItems: INavData[] = [
    {
      name: 'CONTENIDO',
      url: '/content',
      iconComponent: { name: 'cil-pencil' },
      children: [
        { name: 'Todas las Entradas', url: 'posts' },
        { name: 'Agregar Nueva', url: 'new-post' },
        { name: 'Categorías', url: 'categories' },
        { name: 'Etiquetas (Tags)', url: 'tags' }
      ]
    },
    {
      name: 'MULTIMEDIA',
      url: '/media',
      iconComponent: { name: 'cil-folder' },
      children: [
         { name: 'Biblioteca', url: 'library' },
         { name: 'Subir Archivo', url: 'upload-media' }
      ]
    },
    {
      name: 'SEO & MARKETING',
      url: '/seo',
      iconComponent: { name: 'cil-graph' },
      children: [
         { name: 'Analíticas', url: 'analytics' },
         { name: 'Redes Sociales', url: 'social' }
      ]
    },
    {
      name: 'CONFIGURACIÓN',
      url: '/settings',
      iconComponent: { name: 'cil-settings' },
       children: [
         { name: 'Usuarios', url: 'users' },
         { name: 'Ajustes Generales', url: 'general-settings' }
      ]
    }
  ];

  public cmsStats = [
    { label: 'ARTÍCULOS PUBLICADOS', value: '1,240', color: 'success', icon: cilPencil },
    { label: 'COMENTARIOS PENDIENTES', value: '42', color: 'danger', icon: cilCommentSquare },
    { label: 'VISITAS TOTALES', value: '85,349', color: 'primary', icon: cilGraph }
  ];

  recentPosts = [
    { id: 101, title: 'Tendencias de Desarrollo Web 2025', author: 'Juan Perez', category: 'Tecnología', date: '04 Dic 2025', status: 'Publicado' },
    { id: 102, title: 'Guía de SEO Avanzado', author: 'Maria Lopez', category: 'Marketing', date: '02 Dic 2025', status: 'Borrador' },
    { id: 103, title: 'Receta de Café perfecto', author: 'Carlos Diaz', category: 'Lifestyle', date: '28 Nov 2025', status: 'Publicado' },
    { id: 104, title: 'Introducción a Angular v19', author: 'Juan Perez', category: 'Programación', date: '25 Nov 2025', status: 'Pendiente' }
  ];

  mediaFiles: any[] = [
    { name: 'banner-principal.jpg', type: 'image/jpeg', size: '250 KB', date: '2025-12-04' },
    { name: 'reporte-anual.pdf', type: 'application/pdf', size: '2.5 MB', date: '2025-12-03' }
  ];

  categories = [ { id: 1, name: 'Tecnología', slug: 'tecnologia', desc: 'Gadgets y Software', count: 45 } ];
  tags = [ { id: 1, name: 'Angular', slug: 'angular' }, { id: 2, name: 'Web', slug: 'web' } ];

  analyticsKpi = [
    { label: 'Usuarios Únicos', val: '12,504', trend: '+12%', color: 'info' },
    { label: 'Tasa de Rebote', val: '45.3%', trend: '-2%', color: 'success' },
    { label: 'Duración Sesión', val: '3m 15s', trend: '+0.5%', color: 'primary' },
    { label: 'Páginas/Sesión', val: '4.2', trend: '+5%', color: 'warning' }
  ];
  trafficSources = [
    { source: 'Orgánico (Google)', percent: 65, color: 'success', visits: 8125 },
    { source: 'Directo', percent: 20, color: 'primary', visits: 2500 },
    { source: 'Redes Sociales', percent: 10, color: 'info', visits: 1250 },
    { source: 'Referidos', percent: 5, color: 'danger', visits: 625 }
  ];
  topPages = [
    { path: '/blog/angular-19-features', views: 3400, change: 'up' },
    { path: '/productos/camara-sony', views: 2100, change: 'down' },
    { path: '/contacto', views: 1500, change: 'flat' }
  ];

  socialNetworks = [
    { id: 1, name: 'Facebook', url: 'https://fb.com/micms', followers: '15.2K', status: 'Conectado', color: 'primary' },
    { id: 2, name: 'Instagram', url: 'https://instagr.am/micms', followers: '8.5K', status: 'Conectado', color: 'danger' }, 
    { id: 3, name: 'Twitter / X', url: '', followers: '-', status: 'Desconectado', color: 'dark' },
    { id: 4, name: 'LinkedIn', url: 'https://linkedin.com/co/micms', followers: '500', status: 'Conectado', color: 'info' }
  ];

  users = [
    { id: 1, name: 'Admin Principal', email: 'admin@jbnetsys.com', role: 'Administrador', status: 'Activo', avatar: 'A', color: 'dark' },
    { id: 2, name: 'María Editora', email: 'maria@cms.com', role: 'Editor', status: 'Activo', avatar: 'M', color: 'primary' },
    { id: 3, name: 'Carlos Autor', email: 'carlos@redaccion.com', role: 'Autor', status: 'Inactivo', avatar: 'C', color: 'warning' },
    { id: 4, name: 'Soporte', email: 'support@dev.com', role: 'Administrador', status: 'Activo', avatar: 'S', color: 'info' }
  ];

  siteConfig = {
    siteName: 'JBNet Sys CMS Demo',
    siteDescription: 'Portal de noticias tecnológicas.',
    adminEmail: 'contacto@jbnetsys.com',
    maintenanceMode: false,
    postsPerPage: 10,
    language: 'es'
  };

  currentView: string = 'dashboard'; 
  currentTitle: string = 'Resumen General';
  
  showModalPost: boolean = false;
  showModalCategory: boolean = false;
  showModalTag: boolean = false;
  showModalUpload: boolean = false;
  showModalSocial: boolean = false;
  showModalUser: boolean = false;

  uploadProgress: number = 0;
  isUploading: boolean = false;
  selectedFile: File | null = null;
  fileName: string = 'Ningún archivo seleccionado';

  postForm: FormGroup;
  categoryForm: FormGroup;
  tagForm: FormGroup;
  socialForm: FormGroup;
  userForm: FormGroup;
  settingsForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.postForm = this.fb.group({ title: ['', Validators.required], category: ['Tecnología'], status: ['Borrador'] });
    this.categoryForm = this.fb.group({ name: ['', Validators.required], slug: [''], desc: [''] });
    this.tagForm = this.fb.group({ name: ['', Validators.required], slug: [''] });
    this.socialForm = this.fb.group({ id: [''], name: [{value: '', disabled: true}], url: ['', Validators.required], status: [false] });

    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['Autor', Validators.required],
      status: ['Activo']
    });

    this.settingsForm = this.fb.group({
      siteName: [this.siteConfig.siteName, Validators.required],
      siteDescription: [this.siteConfig.siteDescription],
      adminEmail: [this.siteConfig.adminEmail, [Validators.required, Validators.email]],
      maintenanceMode: [this.siteConfig.maintenanceMode],
      postsPerPage: [this.siteConfig.postsPerPage],
      language: [this.siteConfig.language]
    });
  }

  
  handlePostModal(v: boolean) { this.showModalPost = v; if(v) this.postForm.reset({category: 'Tecnología', status: 'Borrador'}); }
  openPostModal() { this.handlePostModal(true); }

  handleCategoryModal(v: boolean) { this.showModalCategory = v; if(v) this.categoryForm.reset(); }
  openCategoryModal() { this.handleCategoryModal(true); }

  handleTagModal(v: boolean) { this.showModalTag = v; if(v) this.tagForm.reset(); }
  openTagModal() { this.handleTagModal(true); }

  handleUploadModal(v: boolean) { 
    this.showModalUpload = v; 
    if(v) { this.uploadProgress = 0; this.isUploading = false; this.selectedFile = null; this.fileName = '...'; } 
  }
  openUploadModal() { this.handleUploadModal(true); }

  handleSocialModal(v: boolean) { this.showModalSocial = v; }
  
  handleUserModal(v: boolean) { this.showModalUser = v; if(v) this.userForm.reset({role: 'Autor', status: 'Activo'}); }
  openUserModal() { this.handleUserModal(true); }

  selectView(viewId: string, titleName: string) {
    if(viewId === 'new-post') { this.openPostModal(); return; }
    if(viewId === 'upload-media') {
        this.currentView = 'library'; this.currentTitle = 'Biblioteca'; this.openUploadModal(); return;
    }
    this.currentView = viewId;
    this.currentTitle = titleName;
  }
  
  goDashboard() { this.currentView = 'dashboard'; this.currentTitle = 'Resumen General'; }
  getStatusColor(status: string) { return status === 'Publicado' ? 'success' : (status === 'Borrador' ? 'secondary' : 'warning'); }

  savePost() { 
    if(this.postForm.valid) { 
        this.recentPosts.unshift({...this.postForm.value, id: Math.floor(Math.random()*1000), date:'Hoy', author: 'Admin'}); 
        this.handlePostModal(false); 
    } 
  }
  
  saveCategory() { 
      if(this.categoryForm.valid) { 
        this.categories.push({ id: Math.random(), name: this.categoryForm.value.name, slug: 'cat-new', desc: this.categoryForm.value.desc, count:0}); 
        this.handleCategoryModal(false); 
    } 
  }
  deleteCategory(id: number) { this.categories = this.categories.filter(c => c.id !== id); }

  saveTag() { 
      if(this.tagForm.valid) {
          this.tags.push({id: Math.random(), name: this.tagForm.value.name, slug: 'tag-new'});
          this.handleTagModal(false);
      }
  }
  deleteTag(id: number) { this.tags = this.tags.filter(t => t.id !== id); }

  editSocial(net: any) { 
      this.socialForm.setValue({id: net.id, name: net.name, url: net.url, status: net.status === 'Conectado'}); 
      this.handleSocialModal(true); 
  }
  saveSocial() {
      if(this.socialForm.valid) {
          const val = this.socialForm.value;
          const index = this.socialNetworks.findIndex(x => x.id === val.id);
          if(index !== -1) {
              this.socialNetworks[index].url = val.url;
              this.socialNetworks[index].status = val.status ? 'Conectado' : 'Desconectado';
          }
          this.handleSocialModal(false);
      }
  }

  saveUser() {
    if(this.userForm.valid) {
      const val = this.userForm.value;
      this.users.push({
        id: Math.random(), name: val.name, email: val.email, role: val.role, status: val.status, avatar: val.name.charAt(0).toUpperCase(), color: 'secondary'
      });
      this.handleUserModal(false);
    }
  }
  deleteUser(id: number) {
    if(confirm('¿Eliminar usuario?')) this.users = this.users.filter(u => u.id !== id);
  }

  saveSettings() {
    if(this.settingsForm.valid) {
      this.siteConfig = { ...this.settingsForm.value };
      alert('¡Configuración Guardada!');
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) { this.selectedFile = file; this.fileName = file.name; }
  }

  executeUpload() {
    if (!this.selectedFile) return;
    this.isUploading = true;
    const interval = setInterval(() => {
        this.uploadProgress += 15;
        if (this.uploadProgress >= 100) {
            clearInterval(interval);
            const sizeMB = (this.selectedFile!.size / (1024*1024)).toFixed(2) + ' MB';
            this.mediaFiles.unshift({
                name: this.selectedFile!.name, type: this.selectedFile!.type || 'unk', size: sizeMB, date: new Date().toISOString().substring(0,10)
            });
            this.isUploading = false;
            setTimeout(() => this.handleUploadModal(false), 500); 
        }
    }, 150);
  }
}