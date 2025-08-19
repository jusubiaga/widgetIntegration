window.ENV = {
  COURSE: {
    long_name:
      "GESTIÓN DE INNOVACIÓN_CABA - BIOLOGIA CELULAR -  DEVBIOQ3.202310.1341.TR.AV",
  },
  user: {
    mail: "",
    id: "149587",
    name: "User Bitlogic",
    integration_id: "USER_BITLOGIC",
    sis_user_id: "USER_BITLOGIC",
  },
};

import { StrategyFactory } from "./strategies";

// Función principal que se ejecuta cuando se carga la página
async function main() {
  console.log("StrategyFactory - Aprendiz IO Widget Integration");
  console.log("==================================================");

  try {
    // Crear estrategias de ejemplo
    console.log("🚀 Creando estrategias de ejemplo...");

    const canvasStrategy = StrategyFactory.createStrategy({
      type: "canvas",
      clientId: "default",
      instance: "default",
    });

    // Mostrar información de las estrategias creadas
    console.log("Estrategias creadas:");
    console.log("- Canvas:", canvasStrategy.getPlatformName());

    // Cargar datos de ejemplo
    console.log("\nCargando datos de ejemplo...");

    await canvasStrategy.loadWidget();

    // Verificar datos en window.aprendizIo
    console.log("\n🌐 Datos en window.aprendizIo:");
    console.log("- Usuario Canvas:", window.aprendizIo?.user);
    console.log("- Curso Canvas:", window.aprendizIo?.course);

    // Información de la factory
    console.log("\n🏭 Información de StrategyFactory:");
    console.log("- Total de estrategias:", StrategyFactory.getStrategyCount());
    console.log("- Claves de estrategias:", StrategyFactory.getStrategyKeys());

    console.log("\n🎉 ¡Ejemplo completado exitosamente!");
    console.log("💡 Puedes usar las estrategias desde la consola:");
    console.log(
      "   - StrategyFactory.getStrategy('canvas', 'demo_client_001')"
    );
    console.log("   - window.aprendizIo.user");
    console.log("   - window.aprendizIo.course");
  } catch (error) {
    console.error("❌ Error ejecutando los ejemplos:", error);
  }
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", main);
} else {
  main();
}

// Exportar para uso en consola del navegador
(window as any).StrategyFactory = StrategyFactory;
