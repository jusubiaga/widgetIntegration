// Interfaz base para todas las estrategias de integración de widgets
export interface IntegrationStrategy {
  loadWidget(): Promise<boolean>;
  loadUser(): Promise<User | null>;
  loadCourse(): Promise<Course | null>;
  getPlatformName(): string;
  getBaseUrl(): string;
  getRootId(): string;
}

export interface WidgetConfig {
  courseId?: string;
  username?: string;
  userId?: string;
  courseName?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  integration_id: string;
  sis_user_id: string;
}

export interface Course {
  id: string;
  name: string;
  code?: string;
  description?: string;
}
