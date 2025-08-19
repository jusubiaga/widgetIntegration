import { IntegrationStrategy, User, Course } from "./IntegrationStrategy";

export class CanvasStrategy implements IntegrationStrategy {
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
      console.log("Cargando widget de chatbot en Canvas...");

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

      console.log("✅ Widget de chatbot cargado exitosamente en Canvas");
      return true;
    } catch (error) {
      console.error("❌ Error cargando widget en Canvas:", error);
      return false;
    }
  }

  async loadUser(): Promise<User | null> {
    try {
      const user = window.ENV?.user ?? {};
      console.log(`🔄 Cargando usuario ${user.id} en Canvas...`);

      // TODO: Widget TutorVirtual
      // fetch("/api/v1/users/self", {
      //   method: "GET",
      //   headers: {
      //     Accept: "application/json",
      //   },
      // })
      //   .then((response) => response.json())
      //   .then((user) => {
      //     window.ENV.user = {
      //       id: user.id,
      //       name: user.name,
      //       email: user.email,
      //       integration_id: user.integration_id,
      //       sis_user_id: user.sis_user_id,
      //     };
      //   })
      //   .catch((error) => console.error("Error fetching user data:", error));

      // Simular llamada a la API de Canvas
      const mockUser: User = {
        id: user?.id ?? "",
        name: user?.name ?? "",
        email: user?.mail ?? "",
        integration_id: user?.integration_id ?? "",
        sis_user_id: user?.sis_user_id ?? "",
      };

      // Guardar usuario en window.aprendiz-io.user
      if (!window.aprendizIo) {
        window.aprendizIo = {};
      }
      window.aprendizIo.user = mockUser;

      console.log("✅ Usuario cargado exitosamente en Canvas:", mockUser);
      return mockUser;
    } catch (error) {
      console.error("❌ Error cargando usuario en Canvas:", error);
      return null;
    }
  }

  async loadCourse(): Promise<Course | null> {
    try {
      // Obtener ID del curso desde window.ENV o generar uno por defecto
      const course = window.ENV?.COURSE ?? {};
      console.log(`🔄 Cargando curso ${course.long_name} en Canvas...`);

      // Simular llamada a la API de Canvas
      const mockCourse: Course = {
        id: course?.id ?? "",
        name: course?.long_name ?? "",
        code: course?.long_name ?? "",
        description: "",
      };

      // Guardar curso en window.aprendizIo.course
      if (!window.aprendizIo) {
        window.aprendizIo = {};
      }
      window.aprendizIo.course = mockCourse;

      console.log("✅ Curso cargado exitosamente en Canvas:", mockCourse);
      return mockCourse;
    } catch (error) {
      console.error("❌ Error cargando curso en Canvas:", error);
      return null;
    }
  }

  getPlatformName(): string {
    return "Canvas";
  }
}
