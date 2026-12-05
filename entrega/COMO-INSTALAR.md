# Nella Melody · cómo instalarlo en la tablet de Antonella

Archivo actual: `NellaMelody-1.1.0.apk` (4,8 MB). El primero fue `NellaMelody-1.0.0.apk`. Funciona sin internet, siempre en horizontal y a pantalla completa.

## Instalarlo (Samsung Galaxy Tab S9 FE+)

1. Pásale el archivo a la tablet: por WhatsApp (como documento), Google Drive, Quick Share o con un cable.
2. En la tablet, toca el archivo `NellaMelody-1.0.0.apk`.
3. Si aparece "Por tu seguridad, tu tablet no puede instalar apps desconocidas de esta fuente", toca **Ajustes** y activa **Permitir desde esta fuente**. Vuelve atrás.
4. Toca **Instalar**. Si Play Protect avisa que es una app desconocida, toca **Más detalles → Instalar de todas formas**. Es normal: la app no viene de la Play Store.
5. Ábrela desde el ícono de My Melody. La primera vez Android muestra un aviso de "pantalla completa": se toca **Entendido**.

Para salir del juego: deslizar desde el borde de abajo (o de arriba) para que aparezcan los botones de Android.

## Actualizar a la 1.1.0 (sin perder la partida)

1. Pásale `NellaMelody-1.1.0.apk` a la tablet, igual que la primera vez.
2. Tócalo y elige **Actualizar**. **No desinstales la versión anterior**: se instala encima y la partida queda igual (corazones, Notas Rosas, refri, flores, cartas).
3. Al abrirla, en Opciones → Créditos debe decir "Versión 1.1.0".
4. Un ratito después de entrar a la casa, My Melody pregunta si puede avisar en la noche. Si toca **Sí, avísame**, Android muestra su propia ventana de permiso: hay que tocar **Permitir**. Se puede cambiar después en Opciones → Aviso.

Sobre el recordatorio: llega uno solo, entre las 10:30 y las 11:30 pm (Android elige el minuto para cuidar la batería), y únicamente los días en que no abrió el juego. Después de 14 días seguidos sin entrar, deja de avisar hasta que vuelva a abrirlo. Si no llega, en la tablet ve a **Ajustes → Batería → Límites de uso en segundo plano** y revisa que Nella Melody no esté en "Aplicaciones en suspensión profunda".

## Muy importante para las próximas versiones

- **Nunca desinstales la app para poner una versión nueva**: desinstalar borra toda su partida (Notas Rosas, corazones, flores, cartas leídas). Las versiones nuevas se instalan encima y la partida se conserva.
- Para que Android acepte instalar encima, cada versión tiene que estar firmada con **la misma clave**: `apk/firma/nella-melody-firma.keystore` (es la clave de esta laptop, `C:\Users\…\.android\debug.keystore`). **Guarda una copia en dos lugares fuera de la laptop** (por ejemplo, Drive y un pendrive). Si se pierde, una versión nueva ya no se podría instalar sin borrar la partida.
- Para la próxima versión, sube `versionCode` (2, 3, …) y `versionName` en `apk/android/app/build.gradle`.

## Cómo compilar una versión nueva (para Nico)

Desde `apk/`, con PowerShell:

```
python preparar_www.py
npx cap sync android
cd android
$env:JAVA_HOME = 'D:\Program Files\Eclipse Adoptium\jdk-21.0.10.7-hotspot'
$env:ANDROID_HOME = 'D:\Android\SDK'
$env:GRADLE_USER_HOME = 'D:\Android\Gradle'
$env:TEMP = 'E:\tmpnella'; $env:TMP = 'E:\tmpnella'
New-Item -ItemType Directory -Force 'E:\tmpnella' | Out-Null
.\gradlew.bat assembleRelease
```

El APK queda en `apk/android/app/build/outputs/apk/release/app-release.apk`. Se usa `cap sync` (y no `cap copy`) porque desde la 1.1.0 hay un plugin nativo, el de las notificaciones. (La carpeta temporal corta `E:\tmpnella` evita el error "Unable to establish loopback connection" de Gradle; la línea `New-Item` la crea si no existe.)

## Qué se probó antes de entregar

- En un emulador de Android 17 (Pixel 7 Pro): se instala, abre en horizontal y a pantalla completa, el 3D y la letra funcionan, la partida empieza de cero ("Primera visita", 0/100 Notas, regalo de bienvenida) y **se guarda** al cerrar y volver a abrir la app.
- El juego no pide nada a internet: three.js y la letra Fredoka van dentro del APK.
- La prueba automática del "mono loco" (más de 25 corridas de 10 minutos simulados durante el desarrollo) no encontró fallas.
- Lo único que no se pudo probar es la tablet real: si algo se ve raro allá, una captura alcanza para arreglarlo.

### Versión 1.1.0 (2026-12-05)

- **Actualización sin perder la partida:** en un emulador de Android 17 se instaló la 1.0.0, se jugó (67 ♥, 1 Nota Rosa, encargos a medias) y se instaló la 1.1.0 encima. Android la aceptó como actualización y la partida quedó idéntica.
- El APK está firmado con la misma clave que la 1.0.0 (huella SHA-256 `94ce13c4…c064eeff`), con el mismo `appId` y `versionCode 2`.
- **Recordatorio:** la tarjeta de My Melody y el permiso de Android aparecen bien; quedan programados 14 avisos, uno por noche a las 10:30 pm desde el día siguiente; el aviso de prueba llegó con su ícono y texto, y al tocarlo abre el juego.
- Antes, en el navegador: partidas reales de la 1.0.0 abiertas con la 1.1.0 (también una avanzada, y con datos dañados a propósito), días sin entrar, noche y amanecer, y 11 corridas del "mono loco" sin fallas.
- No se probó en la tablet real ni dejando pasar una noche de verdad: la hora exacta de llegada depende del ahorro de batería de Samsung.
