import { IntegrationStrategy, User, Course } from "./IntegrationStrategy";

export class MoodleStrategy implements IntegrationStrategy {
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
      console.log("Cargando widget de chatbot en Moodle...");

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

      console.log("✅ Widget de chatbot cargado exitosamente en Moodle");
      return true;
    } catch (error) {
      console.error("❌ Error cargando widget en Moodle:", error);
      return false;
    }
  }

  async loadUser(): Promise<User | null> {
    try {
      // Obtener ID del usuario desde window.ENV o generar uno por defecto
      const userId = "moodle_user_" + Math.random().toString(36).substr(2, 9);
      console.log(`🔄 Cargando usuario ${userId} en Moodle...`);

      // Simular llamada a la API de Moodle
      // En implementación real, aquí harías fetch a la API de Moodle
      const mockUser: User = {
        id: userId,
        name: `Estudiante Moodle ${userId}`,
        email: `user_${userId}@moodle.edu`,
        integration_id: `moodle_${userId}`,
        sis_user_id: `sis_${userId}`,
      };

      // Guardar usuario en window.aprendizIo.user
      if (!window.aprendizIo) {
        window.aprendizIo = {};
      }
      window.aprendizIo.user = mockUser;

      console.log("✅ Usuario cargado exitosamente en Moodle:", mockUser);
      return mockUser;
    } catch (error) {
      console.error("❌ Error cargando usuario en Moodle:", error);
      return null;
    }
  }

  async loadCourse(): Promise<Course | null> {
    try {
      // Obtener ID del curso desde window.ENV o generar uno por defecto
      const courseId =
        "moodle_course_" + Math.random().toString(36).substr(2, 9);
      console.log(`🔄 Cargando curso ${courseId} en Moodle...`);

      // Simular llamada a la API de Moodle
      // En implementación real, aquí harías fetch a la API de Moodle
      const mockCourse: Course = {
        id: courseId,
        name: `Curso ${courseId}`,
        code: courseId,
        description: `Descripción del curso ${courseId} en Moodle LMS`,
      };

      // Guardar curso en window.aprendizIo.course
      if (!window.aprendizIo) {
        window.aprendizIo = {};
      }
      window.aprendizIo.course = mockCourse;

      console.log("✅ Curso cargado exitosamente en Moodle:", mockCourse);
      return mockCourse;
    } catch (error) {
      console.error("❌ Error cargando curso en Moodle:", error);
      return null;
    }
  }

  getPlatformName(): string {
    return "Moodle";
  }
}
