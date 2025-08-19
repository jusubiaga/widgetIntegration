import { IntegrationStrategy, User, Course } from "./IntegrationStrategy";

export class WordPressStrategy implements IntegrationStrategy {
  private clientId: string;
  private instance: string;

  constructor(clientId: string, instance?: string) {
    this.clientId = clientId;
    this.instance = instance || "default";
  }

  getBaseUrl(): string {
    return import.meta.env.VITE_BASE_URL ?? "";
  }

  getRootId(): string {
    return import.meta.env.VITE_ROOT_ID ?? "";
  }

  async loadWidget(): Promise<boolean> {
    try {
      console.log("Cargando widget de chatbot en WordPress...");

      await this.loadUser();
      await this.loadCourse();

      // Configurar variables globales del chatbot
      if (!window.aprendizIo) {
        window.aprendizIo = {};
      }
      window.aprendizIo.clientId = this.clientId;
      window.aprendizIo.instance = this.instance;

      // Crear contenedor para el chatbot
      const root = document.createElement("div");
      root.setAttribute("id", this.getRootId());
      document.body.appendChild(root);

      // Cargar script del chatbot
      let aidvisorJs: string;

      aidvisorJs = `${this.getBaseUrl()}/static/main.js`;
      console.log("🚀 Modo producción: usando JS del CDN");

      // Usar fetch para cargar el script
      const response = await fetch(aidvisorJs);
      if (!response.ok) {
        throw new Error(`Error cargando script: ${response.status}`);
      }

      const scriptText = await response.text();
      const script = document.createElement("script");
      script.textContent = scriptText;
      document.head.appendChild(script);

      console.log("✅ Widget de chatbot cargado exitosamente en WordPress");
      return true;
    } catch (error) {
      console.error("❌ Error cargando widget en WordPress:", error);
      return false;
    }
  }

  async loadUser(): Promise<User | null> {
    try {
      // Obtener ID del usuario desde window.ENV o generar uno por defecto
      const userId = "wp_user_" + Math.random().toString(36).substr(2, 9);
      console.log(`🔄 Cargando usuario ${userId} en WordPress...`);

      // Simular llamada a la API de WordPress
      // En implementación real, aquí harías fetch a la API de WordPress
      const mockUser: User = {
        id: userId,
        name: `Usuario WordPress ${userId}`,
        email: `user_${userId}@wordpress.com`,
        integration_id: `wp_${userId}`,
        sis_user_id: `sis_${userId}`,
      };

      // Guardar usuario en window.aprendizIo.user
      if (!window.aprendizIo) {
        window.aprendizIo = {};
      }
      window.aprendizIo.user = mockUser;

      console.log("✅ Usuario cargado exitosamente en WordPress:", mockUser);
      return mockUser;
    } catch (error) {
      console.error("❌ Error cargando usuario en WordPress:", error);
      return null;
    }
  }

  async loadCourse(): Promise<Course | null> {
    try {
      // Obtener ID del curso desde window.ENV o generar uno por defecto
      const courseId = "wp_course_" + Math.random().toString(36).substr(2, 9);
      console.log(`🔄 Cargando curso ${courseId} en WordPress...`);

      // Simular llamada a la API de WordPress
      // En implementación real, aquí harías fetch a la API de WordPress
      const mockCourse: Course = {
        id: courseId,
        name: `Curso ${courseId}`,
        code: courseId,
        description: `Descripción del curso ${courseId} en WordPress CMS`,
      };

      // Guardar curso en window.aprendizIo.course
      if (!window.aprendizIo) {
        window.aprendizIo = {};
      }
      window.aprendizIo.course = mockCourse;

      console.log("✅ Curso cargado exitosamente en WordPress:", mockCourse);
      return mockCourse;
    } catch (error) {
      console.error("❌ Error cargando curso en WordPress:", error);
      return null;
    }
  }

  getPlatformName(): string {
    return "WordPress";
  }
}
