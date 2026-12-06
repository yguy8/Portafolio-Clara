const URL_KHAN_ELECTRICA = "https://es.khanacademy.org/science/electrical-engineering";
const URL_ARDUINO_YT = "https://youtube.com/playlist?list=PLyLh25DppBIe40j3VBAslnVfs4Pz-B3ZB&si=Qd4lbfQMiO4IiaOO";
const SENSORES_ARDUINO = "https://youtube.com/playlist?list=PLkjnQ3NFTPnY1eNyLDGi547gkVui1vyn2&si=Jk7tP960hVzpUFeE";

const DATA = {
  camino: [
    {
      titulo: "1. Bases teóricas",
      hijos: [
        {
          titulo: "Ingeniería Eléctrica (Khan Academy)",
          tipo: "enlace",
          url: URL_KHAN_ELECTRICA,
          nota: "Curso base para entender circuitos, corriente, voltaje, potencia y análisis eléctrico."
        },
        {
          titulo: "Arduino desde cero (YouTube)",
          tipo: "enlace",
          url: URL_ARDUINO_YT,
          nota: "Playlist de YouTube con explicaciones paso a paso para principiantes en Arduino."
        },
        {
          titulo: "Sensores Arduino (YouTube)",
          tipo: "enlace",
          url: SENSORES_ARDUINO,
          nota: "Playlist de YouTube que explica resistencias, condensadores, diodos, transistores y más."
        }
      ]
    },
    {
      titulo: "2. Placas y práctica",
      hijos: [
        {
          titulo: "Arduino",
          hijos: [
            { titulo: "Básico", tipo: "filtro", filtro: "arduino-basico" },
            { titulo: "Proyectos", tipo: "filtro", filtro: "arduino-proyectos" }
          ]
        },
        {
          titulo: "ESP32",
          hijos: [
            { titulo: "Básico", tipo: "filtro", filtro: "esp32-basico" },
            { titulo: "Proyectos", tipo: "filtro", filtro: "esp32-proyectos" }
          ]
        },
        {
          titulo: "Arduino + Processing",
          hijos: [
            { titulo: "Visualización e Interfaz", tipo: "filtro", filtro: "arduino-processing" }
          ]
        }
      ]
    }
  ],
  proyectos: [
    // ================= ARDUINO BÁSICO =================
    {
      id: "boton",
      titulo: "Botón",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/Boton",
      foto: null,
      resumen: "Lectura de entradas digitales con pulsador/botón.",
      explicacion: "Entender cómo lee el microcontrolador un estado alto/bajo y cómo evitar lecturas ambiguas.",
      codigo: `int buttonPin = 4;
        int ledPin = 2;
        int buttonRead;
        int dt = 500;

        void setup() {
          // put your setup code here, to run once:
          Serial.begin(9660);
          pinMode(buttonPin, INPUT);
          pinMode(ledPin, OUTPUT);
        }

        void loop() {
          // put your main code here, to run repeatedly:
          buttonRead = digitalRead(buttonPin);
          Serial.println(buttonRead);
          delay(dt);

          if (buttonRead = 0) {
            digitalWrite(ledPin, 1);
          } else {
            digitalWrite(ledPin, 0);
        }
    `,
      recurso: "Pulsador, resistencias pull-up/pull-down o INPUT_PULLUP y pin digital.",
      mejoras: "Implementa detección de flanco o antirrebote por tiempo sin usar delay()."
    },
    {
      id: "buzz",
      titulo: "Buzz",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/Buzz",
      foto: null,
      resumen: "Generación de sonidos y tonos con buzzer.",
      explicacion: "Probar señales audibles y frecuencias para dar retroalimentación sonora básica.",
      codigo: `// Pega aquí el código de Buzz\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Buzzer activo o pasivo, resistencia (si aplica) y pin de salida.",
      mejoras: "Crea secuencias de tonos o patrones cortos para distintos estados del sistema."
    },
    {
      id: "display-7-segmentos",
      titulo: "Display 7 Segmentos",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/Display7Segmentos",
      foto: null,
      resumen: "Representación de dígitos y caracteres en un display de 7 segmentos.",
      explicacion: "Traducir valores numéricos a segmentos iluminados entendiendo ánodo o cátodo común.",
      codigo: `// Pega aquí el código de Display7Segmentos\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Display de 7 segmentos, resistencias limitadoras y pines digitales.",
      mejoras: "Agrega un botón para incrementar/reiniciar el contador o arma una tabla de segmentos limpia."
    },
    {
      id: "ldr",
      titulo: "LDR",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/LDR",
      foto: null,
      resumen: "Medición de luz ambiental mediante fotorresistencia (LDR).",
      explicacion: "Convertir un cambio de resistencia por luz en una lectura analógica interpretable.",
      codigo: `// Pega aquí el código de LDR\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "LDR, divisor de tensión con resistencia fija y entrada analógica (A0).",
      mejoras: "Observa el rango mínimo y máximo en tu entorno para calibrar umbrales confiables."
    },
    {
      id: "leds",
      titulo: "LEDs",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/Leds",
      foto: null,
      resumen: "Control de encendido, apagado y secuencias con múltiples LEDs.",
      explicacion: "Practicar salidas digitales, limitación de corriente y patrones de control.",
      codigo: `// Pega aquí el código de Leds\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "LEDs, resistencias limitadoras y pines digitales.",
      mejoras: "Haz que el ritmo de encendido dependa de un potenciómetro o de millis()."
    },
    {
      id: "laser",
      titulo: "Láser",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/L%C3%A1ser",
      foto: null,
      resumen: "Activación y control básico de un módulo láser.",
      explicacion: "Manejar el módulo láser desde un pin de control con precaución.",
      codigo: `// Pega aquí el código de Láser\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Módulo láser, pin de señal y alimentación.",
      mejoras: "Condiciona su encendido a un interruptor o sensor y mantén siempre cuidado con la vista."
    },
    {
      id: "monitor-serial",
      titulo: "Monitor Serial",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/MonitorSerial",
      foto: null,
      resumen: "Comunicación por puerto serial para depurar y enviar comandos.",
      explicacion: "Aprender a observar variables internas y controlar acciones desde la computadora.",
      codigo: `// Pega aquí el código de MonitorSerial\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Cable USB / conexión Serial y Monitor Serial del IDE.",
      mejoras: "Haz que el código responda a comandos enviados por texto desde el monitor serial."
    },
    {
      id: "motor-paso-a-paso",
      titulo: "Motor Paso a Paso",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/MotorPasoAPaso",
      foto: null,
      resumen: "Control de giro por pasos y secuencias de bobinas.",
      explicacion: "Entender cómo el orden y la temporización de los pasos determinan dirección y avance.",
      codigo: `// Pega aquí el código de MotorPasoAPaso\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Motor paso a paso, driver/módulo de control y alimentación adecuada.",
      mejoras: "Prueba cambiar dirección, número de pasos y velocidad de giro."
    },
    {
      id: "rgb-catodo-comun",
      titulo: "RGB Cátodo Común",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/RGBCatodocomun",
      foto: null,
      resumen: "Mezcla de colores en un LED RGB de cátodo común usando PWM.",
      explicacion: "Combinar canales rojo, verde y azul ajustando ciclo de trabajo con analogWrite().",
      codigo: `// Pega aquí el código de RGBCatodocomun\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "LED RGB cátodo común, 3 resistencias y pines PWM (~).",
      mejoras: "Genera transiciones suaves de color o controla cada canal con potenciómetros."
    },
    {
      id: "sensores",
      titulo: "Sensores",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/Sensores",
      foto: null,
      resumen: "Pruebas y lecturas iniciales con sensores del kit.",
      explicacion: "Familiarizarme con cómo entregan datos los sensores y cómo interpretar sus lecturas.",
      codigo: `// Pega aquí el código de Sensores\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Sensores de prueba, cableado y monitor serial.",
      mejoras: "Compara lecturas en reposo y bajo estímulo para detectar ruido o variaciones."
    },
    {
      id: "servo",
      titulo: "Servo",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/Servo",
      foto: null,
      resumen: "Posicionamiento angular controlado con un servomotor.",
      explicacion: "Mover un eje a ángulos específicos y entender límites mecánicos y de corriente.",
      codigo: `// Pega aquí el código de Servo\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Servomotor, señal PWM/librería Servo y alimentación.",
      mejoras: "Haz barridos suaves entre dos ángulos en vez de saltos instantáneos."
    },
    {
      id: "termistor-ntc",
      titulo: "Termistor NTC",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/TermistorNTC",
      foto: null,
      resumen: "Sensado de temperatura con termistor NTC.",
      explicacion: "Observar cómo cambia la resistencia del NTC con la temperatura y traducir esa lectura.",
      codigo: `// Pega aquí el código de TermistorNTC\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Termistor NTC, resistencia de referencia y entrada analógica.",
      mejoras: "Activa una señal o alerta cuando la lectura supere un umbral térmico."
    },
    {
      id: "ir-control",
      titulo: "IR Control",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/ircontrol",
      foto: null,
      resumen: "Recepción y decodificación de señales infrarrojas (control remoto).",
      explicacion: "Capturar códigos de un control IR para disparar acciones a distancia.",
      codigo: `// Pega aquí el código de ircontrol\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Receptor IR, control remoto y pines de conexión.",
      mejoras: "Asigna teclas específicas del control para encender o apagar salidas."
    },
    {
      id: "pantalla-lcd",
      titulo: "Pantalla LCD",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/pantallaLCD",
      foto: null,
      resumen: "Visualización de mensajes y datos en pantalla LCD.",
      explicacion: "Mostrar información directamente en pantalla sin depender de la PC.",
      codigo: `// Pega aquí el código de pantallaLCD\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Pantalla LCD, interfaz/conexiones y pines asignados.",
      mejoras: "Muestra el estado de un sensor o contador actualizándolo sin parpadeos molestos."
    },
    {
      id: "registro-desplazamiento",
      titulo: "Registro de Desplazamiento",
      categoria: "arduino-basico",
      etiqueta: "Arduino · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Basico/registroDesplazamiento",
      foto: null,
      resumen: "Ampliación de salidas digitales usando un registro de desplazamiento.",
      explicacion: "Controlar varias salidas usando pocos pines del microcontrolador mediante datos seriales/reloj/latch.",
      codigo: `// Pega aquí el código de registroDesplazamiento\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Registro de desplazamiento (ej. 74HC595), salidas conectadas y pines de control.",
      mejoras: "Encadena otro registro o crea patrones de bits para controlar 8 o más salidas."
    },

    // ================= ARDUINO PROYECTOS =================
    {
      id: "alarma",
      titulo: "Alarma",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/Alarma",
      foto: null,
      resumen: "Sistema de alerta activado por condición o sensor.",
      explicacion: "Por qué diseñé este circuito y qué condición dispara la alarma.",
      codigo: `// Pega aquí el código de Alarma\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Sensores, actuadores (buzzer/LED) y pines utilizados del kit.",
      mejoras: "¿Cómo ingeniártelas para darle más utilidad? Ej. agregar un botón de rearme o distintos patrones de aviso."
    },
    {
      id: "comparador-de-luz",
      titulo: "Comparador de Luz",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/ComparadorDeLuz",
      foto: null,
      resumen: "Detección o comparación de niveles de iluminación.",
      explicacion: "Qué problema de luz quise resolver y cómo definí el umbral de disparo.",
      codigo: `// Pega aquí el código de ComparadorDeLuz\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Sensores de luz (LDR/fotodiodo), resistencias y conexiones.",
      mejoras: "Prueba calibrar el umbral con un potenciómetro o agregar histéresis para evitar parpadeos en el límite."
    },
    {
      id: "estabilizador",
      titulo: "Estabilizador",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/Estabilizador",
      foto: null,
      resumen: "Control o regulación orientado a mantener estabilidad en el sistema.",
      explicacion: "Qué inestabilidad detecté y cómo intenté compensarla.",
      codigo: `// Pega aquí el código de Estabilizador\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Componentes, lectura de referencia y salida de control.",
      mejoras: "Ajusta la respuesta ante cambios bruscos y mide con el multímetro o monitor serial cómo reacciona."
    },
    {
      id: "limpiaparabrisas",
      titulo: "Limpiaparabrisas",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/Limpiaparabrisas",
      foto: null,
      resumen: "Movimiento de barrido controlado simulando o prototipando un limpiaparabrisas.",
      explicacion: "Por qué elegí ese rango de movimiento y ritmo de barrido.",
      codigo: `// Pega aquí el código de Limpiaparabrisas\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Servo/motor, alimentación y pines de control.",
      mejoras: "Agrega velocidades seleccionables o un sensor de lluvia/humedad para automatizar el barrido."
    },
    {
      id: "luces-navidad",
      titulo: "Luces de Navidad",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/LucesNavidad",
      foto: null,
      resumen: "Secuencias luminosas y patrones de encendido.",
      explicacion: "Qué secuencias quise armar y cómo evité que se volvieran monótonas.",
      codigo: `// Pega aquí el código de LucesNavidad\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "LEDs, resistencias limitadoras y pines usados.",
      mejoras: "Crea modos seleccionables con un botón o controla el ritmo usando el tiempo sin bloquear el ciclo."
    },
    {
      id: "pinza",
      titulo: "Pinza",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/Pinza",
      foto: null,
      resumen: "Mecanismo de sujeción o apertura/cierre controlado.",
      explicacion: "Qué requerimiento mecánico o de control tenía esta pinza.",
      codigo: `// Pega aquí el código de Pinza\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Actuador (servo/motor), estructura y pines.",
      mejoras: "Limita los ángulos máximos para no forzar el mecanismo y prueba sujetar objetos de distintos tamaños."
    },
    {
      id: "procesadores",
      titulo: "Procesadores",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/Procesadores",
      foto: null,
      resumen: "Pruebas, comparación o flujo de trabajo enfocado en procesamiento.",
      explicacion: "Qué quería observar o comparar sobre el funcionamiento del procesador/control.",
      codigo: `// Pega aquí el código de Procesadores\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Placa, conexiones y notas de prueba.",
      mejoras: "Mide tiempos de ejecución o capacidad de respuesta bajo distintas cargas."
    },
    {
      id: "puntero-laser",
      titulo: "Puntero Láser",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/Puntero%20L%C3%A1ser",
      foto: null,
      resumen: "Control de módulo láser y precauciones de uso.",
      explicacion: "Para qué controlé el láser y qué cuidados tomé al probarlo.",
      codigo: `// Pega aquí el código de Puntero Láser\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Módulo láser, pin de control y medidas de seguridad óptica.",
      mejoras: "Combínalo con movimiento en ejes o activación condicionada, cuidando siempre la seguridad ocular."
    },
    {
      id: "robot-servo",
      titulo: "Robot Servo",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/Robot%20Servo",
      foto: null,
      resumen: "Robótica basada en servomotores para movimiento articulado o desplazamiento.",
      explicacion: "Qué movimiento quería lograr y cómo gestioné la energía de los servos.",
      codigo: `// Pega aquí el código de Robot Servo\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Servomotores, fuente de alimentación y pines.",
      mejoras: "Diseña rutinas encadenadas más fluidas o agrega sensores para reaccionar al entorno."
    },
    {
      id: "robot-seguidor-de-luz",
      titulo: "Robot Seguidor de Luz",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/RobotSeguidorDeLuz",
      foto: null,
      resumen: "Robot móvil que orienta su avance hacia la fuente de luz.",
      explicacion: "Cómo traduje la diferencia de luz entre sensores en dirección de giro.",
      codigo: `// Pega aquí el código de RobotSeguidorDeLuz\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Sensores de luz, motores/drivers y chasis.",
      mejoras: "Agrega una zona muerta (deadband) para evitar que oscile cuando la luz está centrada."
    },
    {
      id: "seguidor-de-luz",
      titulo: "Seguidor de Luz",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/SeguidorDeLuz",
      foto: null,
      resumen: "Sistema que rastrea o responde a la posición de la luz.",
      explicacion: "Qué diferencia tiene este enfoque frente a un robot completo y qué aprendí al calibrarlo.",
      codigo: `// Pega aquí el código de SeguidorDeLuz\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Sensores, actuador/indicador y pines.",
      mejoras: "Prueba distintas condiciones de luz ambiental y observa dónde falla la lectura."
    },
    {
      id: "sensor-patineta",
      titulo: "Sensor Patineta",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/SensorPatineta",
      foto: null,
      resumen: "Detección o medición aplicada a una patineta.",
      explicacion: "Qué quería medir o detectar en la patineta y qué retos físicos/eléctricos surgieron.",
      codigo: `// Pega aquí el código de SensorPatineta\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Sensor utilizado, cableado resistente y alimentación.",
      mejoras: "Filtra vibraciones o falsos contactos y piensa cómo mostrar el estado sin distraer."
    },
    {
      id: "y-5",
      titulo: "Y-5",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/Y-5",
      foto: null,
      resumen: "Proyecto/prototipo identificado como Y-5.",
      explicacion: "De dónde viene el nombre Y-5 y cuál era el objetivo del circuito.",
      codigo: `// Pega aquí el código de Y-5\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Componentes y conexiones clave.",
      mejoras: "Documenta qué versión o iteración representa y qué siguiente paso le darías."
    },
    {
      id: "brazo-robotico",
      titulo: "Brazo Robótico",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/brazoRobotico",
      foto: null,
      resumen: "Control multi-eje de un brazo robótico.",
      explicacion: "Cómo coordiné los ejes y qué problemas de torque, alcance o alimentación aparecieron.",
      codigo: `// Pega aquí el código de brazoRobotico\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Servos/actuadores, control de posición y fuente.",
      mejoras: "Guarda posiciones o secuencias repetibles y prueba movimientos suaves en vez de saltos bruscos."
    },
    {
      id: "medidor-de-distancia",
      titulo: "Medidor de Distancia",
      categoria: "arduino-proyectos",
      etiqueta: "Arduino · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino/Proyectos/medidorDeDistancia",
      foto: null,
      resumen: "Medición de distancia con sensor y salida de lectura.",
      explicacion: "Por qué armé este medidor y qué limitaciones tiene el sensor en distintas superficies.",
      codigo: `// Pega aquí el código de medidorDeDistancia\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Sensor de distancia, pines y forma de mostrar el dato.",
      mejoras: "Añade alertas por rango mínimo/máximo o filtra lecturas erráticas."
    },

    // ================= ESP32 =================
    {
      id: "esp32-led",
      titulo: "LED",
      categoria: "esp32-basico",
      etiqueta: "ESP32 · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/ESP32/LED",
      foto: null,
      resumen: "Control de LED en ESP32.",
      explicacion: "Verificar el flujo de trabajo en ESP32 y el manejo de pines GPIO.",
      codigo: `// Pega aquí el código de ESP32/LED\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "Placa ESP32, LED, resistencia y pin GPIO (recordando niveles lógicos de 3.3V).",
      mejoras: "Prueba temporización no bloqueante o integra el control con otra función del ESP32."
    },
    {
      id: "esp32-rgb",
      titulo: "RGB",
      categoria: "esp32-basico",
      etiqueta: "ESP32 · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/ESP32/RGB",
      foto: null,
      resumen: "Control de color en LED RGB desde ESP32.",
      explicacion: "Explorar salidas moduladas y combinaciones de color en la placa ESP32.",
      codigo: `// Pega aquí el código de ESP32/RGB\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "ESP32, LED RGB, resistencias y pines asignados.",
      mejoras: "Conecta esta mezcla de colores a un servidor web o a una lectura de sensor."
    },
    {
      id: "esp32-servidor-web",
      titulo: "Servidor Web",
      categoria: "esp32-proyectos",
      etiqueta: "ESP32 · Proyectos",
      repoUrl: "https://github.com/yguy8/electro/tree/main/ESP32/ServidorWeb",
      foto: null,
      resumen: "Servidor web alojado en ESP32 para interactuar o consultar estado.",
      explicacion: "Aprovechar la conectividad del ESP32 para servir una interfaz o endpoint ligero.",
      codigo: `// Pega aquí el código de ESP32/ServidorWeb\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "ESP32, red Wi-Fi / configuración de red y rutas del servidor.",
      mejoras: "Muestra lecturas en tiempo real o agrega controles desde la interfaz web."
    },
    {
      id: "esp32-servo",
      titulo: "Servo",
      categoria: "esp32-basico",
      etiqueta: "ESP32 · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/ESP32/Servo",
      foto: null,
      resumen: "Control de servomotor desde ESP32.",
      explicacion: "Mover un servo con ESP32 cuidando alimentación y señales de control.",
      codigo: `// Pega aquí el código de ESP32/Servo\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "ESP32, servomotor, fuente externa si hace falta y pin de señal.",
      mejoras: "Controla el ángulo desde botones, sensores o desde el servidor web del ESP32."
    },
    {
      id: "esp32-comunicacion-uart",
      titulo: "Comunicación UART",
      categoria: "esp32-basico",
      etiqueta: "ESP32 · Básico",
      repoUrl: "https://github.com/yguy8/electro/tree/main/ESP32/comunicacionUART",
      foto: null,
      resumen: "Intercambio de datos serie mediante UART en ESP32.",
      explicacion: "Comprender transmisión/recepción serial (TX/RX), baudrate y protocolos simples entre dispositivos.",
      codigo: `// Pega aquí el código de ESP32/comunicacionUART\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}`,
      recurso: "ESP32, líneas TX/RX, GND común y monitor/dispositivo serie.",
      mejoras: "Define un formato sencillo de mensajes con delimitadores para parsear datos sin errores."
    },

    // ================= ARDUINO + PROCESSING =================
    {
      id: "processing-balanceador",
      titulo: "Balanceador",
      categoria: "arduino-processing",
      etiqueta: "Arduino + Processing",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino-Processing/Balanceador",
      foto: null,
      resumen: "Visualización o monitoreo en Processing conectado a un sistema de balanceo en Arduino.",
      explicacion: "Representar gráficamente el equilibrio o inclinación reportado por Arduino.",
      codigo: `// Pega aquí el código de Arduino / Processing (Balanceador)`,
      recurso: "Placa Arduino, sensor/sistema de balanceo, puerto serial y sketch de Processing.",
      mejoras: "Añade indicadores visuales de error o historial en tiempo real en la ventana de Processing."
    },
    {
      id: "processing-comunicacion",
      titulo: "Comunicación",
      categoria: "arduino-processing",
      etiqueta: "Arduino + Processing",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino-Processing/Comunicaci%C3%B3n",
      foto: null,
      resumen: "Enlace bidireccional o flujo de datos por puerto serial entre Arduino y Processing.",
      explicacion: "Establecer un canal claro para enviar estados o comandos entre hardware y escritorio.",
      codigo: `// Pega aquí el código de Arduino / Processing (Comunicación)`,
      recurso: "Arduino, conexión USB/Serial y programa en Processing.",
      mejoras: "Valida los datos recibidos en ambos lados para evitar lecturas cortadas o desincronizadas."
    },
    {
      id: "processing-leds",
      titulo: "LEDs",
      categoria: "arduino-processing",
      etiqueta: "Arduino + Processing",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino-Processing/Leds",
      foto: null,
      resumen: "Control o espejo visual de LEDs entre Processing y Arduino.",
      explicacion: "Conectar acciones o eventos gráficos de Processing con salidas físicas en Arduino.",
      codigo: `// Pega aquí el código de Arduino / Processing (Leds)`,
      recurso: "Arduino, LEDs con resistencias y sketch en Processing.",
      mejoras: "Haz que el estado de cada LED se refleje en la interfaz o se active con clics/teclas."
    },
    {
      id: "processing-rgb",
      titulo: "RGB",
      categoria: "arduino-processing",
      etiqueta: "Arduino + Processing",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino-Processing/RGB",
      foto: null,
      resumen: "Control o visualización de color RGB sincronizando Processing y Arduino.",
      explicacion: "Usar la interfaz gráfica de Processing para manipular o mostrar colores en el hardware.",
      codigo: `// Pega aquí el código de Arduino / Processing (RGB)`,
      recurso: "Arduino, LED RGB y programa en Processing.",
      mejoras: "Crea un selector visual de color o muestra el color actual en pantalla."
    },
    {
      id: "processing-radar",
      titulo: "Radar",
      categoria: "arduino-processing",
      etiqueta: "Arduino + Processing",
      repoUrl: "https://github.com/yguy8/electro/tree/main/Arduino-Processing/radar",
      foto: null,
      resumen: "Representación tipo radar en Processing alimentada por lecturas de distancia/barrido desde Arduino.",
      explicacion: "Convertir ángulos y distancias medidas por el hardware en una vista gráfica comprensible.",
      codigo: `// Pega aquí el código de Arduino / Processing (radar)`,
      recurso: "Arduino, sensor de distancia/barrido por puerto serial y sketch de radar en Processing.",
      mejoras: "Marca detecciones dentro de un rango útil y suaviza el barrido visual."
    }
  ]
};

let vistaAnterior = "inicio";

function cambiarVista(nombreVista) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${nombreVista}`).classList.add("active");

  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === nombreVista);
  });
}

function renderArbol(nodos) {
  const ul = document.createElement("ul");
  nodos.forEach(nodo => {
    const li = document.createElement("li");
    li.className = "tree-item";

    if (nodo.tipo === "enlace") {
      const a = document.createElement("a");
      a.className = "tree-node clickable";
      a.href = nodo.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `${nodo.titulo} ↗`;
      li.appendChild(a);

      if (nodo.nota) {
        const p = document.createElement("p");
        p.className = "hint";
        p.textContent = nodo.nota;
        li.appendChild(p);
      }
    } else {
      const span = document.createElement("span");
      span.className = "tree-node" + (nodo.tipo === "filtro" ? " clickable" : "");
      span.textContent = nodo.titulo;

      if (nodo.tipo === "filtro") {
        span.addEventListener("click", () => {
          vistaAnterior = "inicio";
          cambiarVista("proyectos");
          renderProyectos(nodo.filtro);
        });
      }
      li.appendChild(span);
    }

    if (nodo.hijos) {
      li.appendChild(renderArbol(nodo.hijos));
    }
    ul.appendChild(li);
  });
  return ul;
}

function renderProyectos(filtroActivo = "todos") {
  const categorias = [
    { id: "todos", nombre: "Todos" },
    { id: "arduino-basico", nombre: "Arduino Básico" },
    { id: "arduino-proyectos", nombre: "Arduino Proyectos" },
    { id: "esp32-basico", nombre: "ESP32 Básico" },
    { id: "esp32-proyectos", nombre: "ESP32 Proyectos" },
    { id: "arduino-processing", nombre: "Arduino + Processing" }
  ];

  const filtrosCont = document.getElementById("filtros-categoria");
  filtrosCont.innerHTML = "";
  categorias.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filtro-btn" + (cat.id === filtroActivo ? " active" : "");
    btn.textContent = cat.nombre;
    btn.addEventListener("click", () => renderProyectos(cat.id));
    filtrosCont.appendChild(btn);
  });

  const lista = document.getElementById("lista-proyectos");
  lista.innerHTML = "";

  const filtrados = filtroActivo === "todos"
    ? DATA.proyectos
    : DATA.proyectos.filter(p => p.categoria === filtroActivo);

  if (filtrados.length === 0) {
    lista.innerHTML = `<p class="subtitle">Aún no hay proyectos aquí. ¡Pronto subiré más!</p>`;
    return;
  }

  filtrados.forEach(proy => {
    const card = document.createElement("div");
    card.className = "proyecto-card";
    card.innerHTML = `
      <div class="proyecto-thumb">
        ${proy.foto ? `<img src="${proy.foto}" alt="${proy.titulo}">` : `<span>Foto / Esquema<br>${proy.etiqueta}</span>`}
      </div>
      <div class="proyecto-info">
        <span class="badge">${proy.etiqueta}</span>
        <h3>${proy.titulo}</h3>
        <p class="subtitle">${proy.resumen}</p>
        <button class="btn btn-primary" data-id="${proy.id}">Ver proyecto</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => abrirDetalleProyecto(proy.id));
    lista.appendChild(card);
  });
}

function abrirDetalleProyecto(id) {
  const proy = DATA.proyectos.find(p => p.id === id);
  if (!proy) return;
  vistaAnterior = "proyectos";

  document.getElementById("contenido-detalle").innerHTML = `
    <span class="badge">${proy.etiqueta}</span>
    <h2>${proy.titulo}</h2>
    <div class="detalle-bloque">
      <h3>Por qué lo hice y qué resuelve</h3>
      <p>${proy.explicacion}</p>
    </div>
    <div class="detalle-bloque">
      <h3>Código / Ejercicio</h3>
      <pre><code>${proy.codigo}</code></pre>
    </div>
    <div class="detalle-bloque">
      <h3>Conexión y recursos</h3>
      <p>${proy.recurso}</p>
      ${proy.repoUrl ? `<p><a href="${proy.repoUrl}" target="_blank" rel="noopener noreferrer">Ver carpeta en GitHub ↗</a></p>` : ""}
    </div>
    <div class="reto-box">
      <h3>Ingéniatelas — Cómo llevarlo más lejos</h3>
      <p>${proy.mejoras}</p>
    </div>
  `;
  cambiarVista("detalle");
}

document.getElementById("arbol-aprendizaje").appendChild(renderArbol(DATA.camino));
renderProyectos();

document.querySelectorAll(".nav-link").forEach(btn => {
  btn.addEventListener("click", () => {
    vistaAnterior = btn.dataset.view;
    cambiarVista(btn.dataset.view);
  });
});

document.getElementById("btn-home").addEventListener("click", () => cambiarVista("inicio"));
document.getElementById("ir-proyectos").addEventListener("click", () => {
  vistaAnterior = "inicio";
  cambiarVista("proyectos");
});
document.getElementById("btn-volver").addEventListener("click", () => cambiarVista(vistaAnterior));
document.getElementById("toggle-camino").addEventListener("click", () => {
  document.getElementById("mapa-sitio").classList.toggle("oculto");
});
