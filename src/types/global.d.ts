// Declaraciones globales para el Aprendiz IO
declare global {
  interface ImportMetaEnv {
    readonly VITE_BASE_URL?: string;
    readonly VITE_ROOT_ID?: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }

  // jQuery declarations
  declare const jQuery: any;
  declare const $: any;

  interface Window {
    aprendizIo?: {
      clientId?: string;
      instance?: string;
      user?: {
        id: string;
        name: string;
        email: string;
        integration_id: string;
        sis_user_id: string;
      };
      course?: {
        id: string;
        name: string;
        code?: string;
        description?: string;
      };
    };
    ENV?: {
      COURSE?: {
        id?: string;
        idnumber?: string;
        shortname?: string;
        fullname?: string;
        long_name?: string;
      };
      user?: {
        id?: string;
        username?: string;
        firstname?: string;
        lastname?: string;
        email?: string;
        fullname?: string;
        mail?: string;
        name?: string;
        integration_id?: string;
        sis_user_id?: string;
      };
      BASE_URL?: string;
    };
  }
}

export {};
