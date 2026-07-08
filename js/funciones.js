function mostrarInfo(proceso){


let contenido="";



switch(proceso){



/* ==================================
        RÉGIMEN ACADÉMICO
================================== */


case "ingreso":

contenido=`

<h2>Ingreso y aprobación de vacantes</h2>

<h3>📌 Descripción</h3>

<p>
Proceso mediante el cual la universidad determina
y organiza las vacantes disponibles para el ingreso
a sus programas académicos.
</p>


<h3>📋 Características</h3>

<ul>

<li>Considera la planificación académica institucional.</li>

<li>Se relaciona con la oferta académica universitaria.</li>

<li>Permite organizar el ingreso de estudiantes.</li>

</ul>

`;

break;




case "matricula":

contenido=`

<h2>Matrícula regular</h2>

<h3>📌 Descripción</h3>

<p>
Proceso académico mediante el cual el estudiante
registra las asignaturas que cursará durante un
periodo académico.
</p>


<h3>🔄 Flujo general</h3>

<ul>

<li>Organización del periodo académico.</li>

<li>Selección de asignaturas.</li>

<li>Verificación académica.</li>

<li>Registro de matrícula.</li>

</ul>

`;

break;





case "traslado":

contenido=`

<h2>Traslado interno</h2>

<h3>📌 Descripción</h3>

<p>
Procedimiento mediante el cual un estudiante
solicita cambio de programa académico dentro
de la universidad.
</p>


<h3>📋 Características</h3>

<ul>

<li>Implica evaluación académica.</li>

<li>Está sujeto a las normas institucionales.</li>

</ul>

`;

break;





case "plan":

contenido=`

<h2>Plan de estudios</h2>


<h3>📌 Descripción</h3>

<p>
Documento académico que organiza las asignaturas,
créditos, secuencia académica y requisitos de
formación profesional.
</p>

`;

break;





case "evaluacion":

contenido=`

<h2>Evaluación académica</h2>


<h3>📌 Descripción</h3>

<p>
Proceso mediante el cual se evalúa el aprendizaje
y desempeño académico del estudiante.
</p>


`;

break;






case "desarrollo":

contenido=`

<h2>Desarrollo académico</h2>


<h3>📌 Descripción</h3>

<p>
Comprende la organización del ciclo lectivo,
actividades académicas y cumplimiento del
calendario universitario.
</p>

`;

break;







/* ==================================
        MATRÍCULA
================================== */



case "ordinaria":

contenido=`

<h2>Matrícula ordinaria</h2>


<h3>📌 Descripción</h3>

<p>
Proceso regular mediante el cual el estudiante
realiza su matrícula dentro del periodo académico
establecido.
</p>


<h3>📋 Características</h3>

<ul>

<li>Se desarrolla según el calendario académico.</li>

<li>Permite registrar asignaturas del periodo.</li>

<li>Forma parte de la organización académica.</li>

</ul>


`;

break;





case "ingresantes":

contenido=`

<h2>Matrícula de ingresantes</h2>


<h3>📌 Descripción</h3>

<p>
Proceso dirigido a estudiantes que han obtenido
una vacante de ingreso e inician su formación
universitaria.
</p>


<h3>📋 Características</h3>

<ul>

<li>Corresponde al inicio de la trayectoria académica.</li>

<li>Permite la incorporación del estudiante.</li>

</ul>


`;

break;






case "extemporanea":

contenido=`

<h2>Matrícula extemporánea</h2>


<h3>📌 Descripción</h3>

<p>
Proceso realizado fuera del periodo ordinario
establecido por la universidad.
</p>


<h3>📋 Características</h3>

<ul>

<li>Se desarrolla bajo disposiciones académicas.</li>

<li>Permite regularizar la matrícula.</li>

</ul>


`;

break;






case "reactualizacion":

contenido=`

<h2>Reactualización de matrícula</h2>


<h3>📌 Descripción</h3>

<p>
Proceso que permite al estudiante continuar sus
estudios después de una interrupción académica.
</p>


`;

break;






case "rectificacion":

contenido=`

<h2>Rectificación de matrícula</h2>


<h3>📌 Descripción</h3>

<p>
Proceso destinado a modificar información
académica registrada previamente.
</p>


`;

break;






case "reserva":

contenido=`

<h2>Reserva de matrícula</h2>


<h3>📌 Descripción</h3>

<p>
Proceso mediante el cual el estudiante puede
suspender temporalmente sus estudios bajo las
condiciones establecidas por la universidad.
</p>


`;

break;









/* ==================================
        EVALUACIÓN ACADÉMICA
================================== */


case "sistemaEvaluacion":

contenido=`

<h2>Sistema de evaluación</h2>


<h3>📌 Descripción</h3>

<p>
Comprende los criterios y procedimientos utilizados
para valorar el aprendizaje del estudiante durante
el desarrollo académico.
</p>


<h3>📋 Características</h3>

<ul>

<li>Permite medir el logro académico.</li>

<li>Se aplica durante el desarrollo de las asignaturas.</li>

</ul>


`;

break;





case "calificaciones":

contenido=`

<h2>Calificaciones</h2>


<h3>📌 Descripción</h3>

<p>
Representan los resultados obtenidos por el estudiante
como consecuencia del proceso de evaluación.
</p>


<h3>📋 Características</h3>

<ul>

<li>Registran el rendimiento académico.</li>

<li>Permiten determinar resultados finales.</li>

</ul>


`;

break;





case "parcialFinal":

contenido=`

<h2>Evaluaciones parciales y finales</h2>


<h3>📌 Descripción</h3>

<p>
Son actividades académicas destinadas a medir el
cumplimiento de los objetivos de aprendizaje
establecidos en cada asignatura.
</p>


`;

break;





case "sustitutorio":

contenido=`

<h2>Examen sustitutorio</h2>


<h3>📌 Descripción</h3>

<p>
Evaluación complementaria considerada dentro de
las disposiciones académicas establecidas.
</p>


`;

break;





case "aplazado":

contenido=`

<h2>Examen de aplazado</h2>


<h3>📌 Descripción</h3>

<p>
Proceso de evaluación especial contemplado dentro
del reglamento académico.
</p>


`;

break;






case "practica":

contenido=`

<h2>Práctica preprofesional</h2>


<h3>📌 Descripción</h3>

<p>
Actividad formativa que permite al estudiante
aplicar conocimientos adquiridos durante su
formación profesional.
</p>


`;

break;

/* ==================================
        CONVALIDACIÓN
================================== */


case "solicitudConvalidacion":

contenido=`

<h2>Presentación de solicitud</h2>


<h3>📌 Descripción</h3>

<p>
Etapa inicial donde el estudiante solicita
la evaluación de reconocimiento de asignaturas.
</p>


`;

break;






case "evaluacionConvalidacion":

contenido=`

<h2>Evaluación de equivalencias</h2>


<h3>📌 Descripción</h3>

<p>
Se analiza la correspondencia entre contenidos,
créditos y características académicas de las
asignaturas.
</p>


`;

break;






case "comisionConvalidacion":

contenido=`

<h2>Revisión por comisión</h2>


<h3>📌 Descripción</h3>

<p>
La solicitud es evaluada considerando los criterios
académicos establecidos por la universidad.
</p>


`;

break;






case "resultadoConvalidacion":

contenido=`

<h2>Resultado del proceso</h2>


<h3>📌 Descripción</h3>

<p>
Luego de la evaluación se determina el resultado
del reconocimiento académico correspondiente.
</p>


`;

break;

/* ==================================
        CICLO VACACIONAL
================================== */



case "organizacionVacacional":

contenido=`

<h2>Organización académica del ciclo vacacional</h2>


<h3>📌 Descripción</h3>

<p>
Comprende la planificación y organización del
periodo académico vacacional de acuerdo con
las disposiciones universitarias.
</p>


<h3>📋 Características</h3>

<ul>

<li>Considera la programación académica.</li>

<li>Organiza las actividades del periodo.</li>

</ul>

`;

break;






case "asignaturasVacacional":

contenido=`

<h2>Asignaturas del ciclo vacacional</h2>


<h3>📌 Descripción</h3>

<p>
Son las asignaturas consideradas dentro de la
programación académica del periodo vacacional.
</p>


`;

break;






case "desarrolloVacacional":

contenido=`

<h2>Desarrollo académico</h2>


<h3>📌 Descripción</h3>

<p>
Comprende la ejecución de actividades académicas
durante el periodo vacacional.
</p>


`;

break;






case "evaluacionVacacional":

contenido=`

<h2>Evaluación del ciclo vacacional</h2>


<h3>📌 Descripción</h3>

<p>
Proceso mediante el cual se determina el logro
de aprendizaje alcanzado durante el desarrollo
del ciclo vacacional.
</p>


`;

break;

/* ==================================
        GRADOS Y TÍTULOS
================================== */



case "gradoAcademico":

contenido=`

<h2>Grado académico</h2>


<h3>📌 Descripción</h3>

<p>
Reconocimiento académico otorgado al estudiante
que culmina satisfactoriamente su formación
universitaria.
</p>


`;

break;







case "tituloProfesional":

contenido=`

<h2>Título profesional</h2>


<h3>📌 Descripción</h3>

<p>
Reconocimiento profesional que acredita la
formación y competencias adquiridas durante
la carrera universitaria.
</p>


`;

break;







case "tesis":

contenido=`

<h2>Modalidad de tesis</h2>


<h3>📌 Descripción</h3>

<p>
Modalidad de titulación basada en la elaboración,
presentación y sustentación de un trabajo de
investigación.
</p>


`;

break;







case "experiencia":

contenido=`

<h2>Experiencia profesional</h2>


<h3>📌 Descripción</h3>

<p>
Modalidad donde se considera la experiencia
profesional como parte del proceso de titulación.
</p>


`;

break;







case "suficiencia":

contenido=`

<h2>Suficiencia profesional</h2>


<h3>📌 Descripción</h3>

<p>
Modalidad orientada a demostrar conocimientos
y competencias profesionales adquiridas.
</p>


`;

break;







case "sustentacion":

contenido=`

<h2>Sustentación</h2>


<h3>📌 Descripción</h3>

<p>
Etapa final donde el estudiante presenta y
defiende el trabajo académico correspondiente
ante una evaluación.
</p>


`;

break;
}



/* Mostrar información */

let zona=document.getElementById("informacionProceso");


if(zona){

zona.innerHTML=contenido;

}


}