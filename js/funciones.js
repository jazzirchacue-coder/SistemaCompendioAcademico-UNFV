function mostrarInfo(proceso){


let contenido = "";



switch(proceso){



// =================================================
// INGRESO Y APROBACIÓN DE VACANTES
// =================================================


case "vacantes":


contenido = `


<h2>🎓 Ingreso y aprobación de vacantes</h2>


<h3>¿Qué es?</h3>


<p>
Es el proceso mediante el cual la universidad
determina y aprueba las vacantes disponibles para
el ingreso de nuevos estudiantes a sus programas
académicos.
</p>



<h3>🔄 Desarrollo del proceso</h3>


<div class="flujo">


<div>
La Facultad propone la cantidad de vacantes
para las Escuelas Profesionales.
</div>


<div class="flecha">
↓
</div>


<div>
El Consejo Universitario evalúa y aprueba
las vacantes correspondientes.
</div>


<div class="flecha">
↓
</div>


<div>
Las vacantes aprobadas quedan establecidas
para el periodo académico.
</div>


<div class="flecha">
↓
</div>


<div>
La Oficina de Admisión ejecuta el proceso
de ingreso.
</div>


<div class="flecha">
↓
</div>


<div>
<strong>Resultado:</strong>
Vacantes aprobadas para el proceso de admisión.
</div>



</div>




<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículos 5 - 6.
</p>



`;

break;









// =================================================
// MATRÍCULA REGULAR
// =================================================


case "matriculaRegular":


contenido = `


<h2>📝 Matrícula regular</h2>



<h3>¿Qué es?</h3>


<p>
Es el procedimiento académico mediante el cual
el estudiante registra las asignaturas que cursará
durante un periodo académico.
</p>




<h3>🔄 Desarrollo del proceso</h3>



<div class="flujo">



<div>
El estudiante revisa el calendario académico
establecido por la universidad.
</div>



<div class="flecha">
↓
</div>



<div>
Selecciona las asignaturas correspondientes
a su plan de estudios.
</div>



<div class="flecha">
↓
</div>



<div>
Se verifica el cumplimiento de condiciones
académicas y prerrequisitos.
</div>



<div class="flecha">
↓
</div>



<div>
La matrícula queda registrada oficialmente.
</div>



<div class="flecha">
↓
</div>



<div>
<strong>Resultado:</strong>
Matrícula registrada correctamente.
</div>



</div>






<h3>📌 Consideraciones</h3>


<ul>

<li>
Debe realizarse dentro del periodo establecido.
</li>

<li>
Debe respetar la organización académica.
</li>

</ul>




<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículos 7 - 17.
</p>



`;

break;









// =================================================
// REPITENCIA POR DESAPROBACIÓN
// =================================================


case "repitencia":


contenido = `


<h2>⚠️ Repitencia por desaprobación</h2>



<h3>¿Qué es?</h3>


<p>
Proceso relacionado con la desaprobación de
asignaturas y las condiciones académicas que
debe considerar el estudiante para continuar
sus estudios.
</p>




<h3>🔄 Desarrollo del proceso</h3>



<div class="flujo">



<div>
Se identifica una asignatura desaprobada.
</div>



<div class="flecha">
↓
</div>



<div>
Se revisa si la asignatura tiene relación
con otros cursos posteriores.
</div>



<div class="flecha">
↓
</div>



<div>
El estudiante debe cumplir nuevamente
con las condiciones académicas establecidas.
</div>



<div class="flecha">
↓
</div>



<div>
<strong>Resultado:</strong>
Continuidad académica según historial del estudiante.
</div>



</div>





<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículos 12 - 14.
</p>




`;

break;
// =================================================
// AMPLIACIÓN DE CRÉDITOS
// =================================================


case "ampliacion":


contenido = `


<h2>➕ Ampliación de créditos</h2>



<h3>¿Qué es?</h3>


<p>
Es el procedimiento mediante el cual el estudiante
puede solicitar llevar una cantidad adicional de
créditos académicos, cumpliendo las condiciones
establecidas por la universidad.
</p>




<h3>🔄 Desarrollo del proceso</h3>


<div class="flujo">



<div>
El estudiante solicita la ampliación de créditos.
</div>


<div class="flecha">
↓
</div>


<div>
El profesor consejero revisa la solicitud
académica.
</div>


<div class="flecha">
↓
</div>


<div>
La Facultad evalúa y autoriza la solicitud.
</div>


<div class="flecha">
↓
</div>


<div>
Se registra la ampliación aprobada.
</div>


<div class="flecha">
↓
</div>


<div>
<strong>Resultado:</strong>
Matrícula con créditos adicionales autorizados.
</div>



</div>





<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículos 15 y 64.
</p>




`;

break;









// =================================================
// TRASLADO INTERNO
// =================================================


case "traslado":


contenido = `


<h2>🔄 Traslado interno</h2>



<h3>¿Qué es?</h3>


<p>
Es el proceso mediante el cual un estudiante
solicita cambiar de Escuela Profesional o Facultad,
según las disposiciones académicas establecidas.
</p>




<h3>🔄 Desarrollo del proceso</h3>


<div class="flujo">



<div>
El estudiante presenta la solicitud de traslado.
</div>



<div class="flecha">
↓
</div>



<div>
La universidad verifica la disponibilidad
y condiciones del traslado.
</div>



<div class="flecha">
↓
</div>



<div>
Se evalúan los estudios realizados previamente.
</div>



<div class="flecha">
↓
</div>



<div>
Se actualiza la situación académica
del estudiante.
</div>



<div class="flecha">
↓
</div>



<div>
<strong>Resultado:</strong>
Estudiante trasladado a la nueva Escuela Profesional.
</div>



</div>





<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículos 18 - 19.
</p>




`;

break;









// =================================================
// RECTIFICACIÓN Y RESERVA DE MATRÍCULA
// =================================================


case "rectificacion":


contenido = `


<h2>✏ Rectificación y reserva de matrícula</h2>



<h3>¿Qué es?</h3>


<p>
Son procedimientos que permiten modificar la
matrícula registrada o suspender temporalmente
los estudios bajo las condiciones establecidas.
</p>




<h3>🔄 Desarrollo del proceso</h3>


<div class="flujo">



<div>
El estudiante solicita la modificación
o reserva correspondiente.
</div>



<div class="flecha">
↓
</div>



<div>
La Escuela Profesional revisa la solicitud.
</div>



<div class="flecha">
↓
</div>



<div>
Se realiza la modificación de matrícula
o registro de reserva.
</div>



<div class="flecha">
↓
</div>



<div>
<strong>Resultado:</strong>
Matrícula actualizada o estudios reservados
temporalmente.
</div>



</div>





<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículos 20 - 22.
</p>



`;

break;









// =================================================
// PÉRDIDA DE CONDICIÓN DE ALUMNO
// =================================================


case "perdidaAlumno":


contenido = `


<h2>🚫 Pérdida de condición de alumno</h2>



<h3>¿Qué es?</h3>


<p>
Es la situación académica en la cual el estudiante
deja de mantener su condición de alumno de la
universidad debido al incumplimiento de las
condiciones establecidas.
</p>




<h3>🔄 Desarrollo del proceso</h3>


<div class="flujo">



<div>
Se identifica una situación académica
que genera separación.
</div>



<div class="flecha">
↓
</div>



<div>
La Facultad realiza la evaluación
correspondiente.
</div>



<div class="flecha">
↓
</div>



<div>
Se registra la separación académica
del estudiante.
</div>



<div class="flecha">
↓
</div>



<div>
<strong>Resultado:</strong>
Pérdida de la condición de alumno universitario.
</div>



</div>





<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículo 23.
</p>



`;

break;
// =================================================
// DESARROLLO DEL CICLO LECTIVO
// =================================================


case "cicloLectivo":


contenido = `


<h2>📅 Desarrollo del ciclo lectivo</h2>



<h3>¿Qué es?</h3>


<p>
Es el conjunto de actividades académicas que se
desarrollan durante el periodo lectivo, considerando
la organización de horarios, sílabos y actividades
de enseñanza.
</p>




<h3>🔄 Desarrollo del proceso</h3>


<div class="flujo">



<div>
La Facultad organiza las actividades académicas
del periodo.
</div>


<div class="flecha">
↓
</div>


<div>
Los docentes desarrollan las asignaturas
según el sílabo establecido.
</div>


<div class="flecha">
↓
</div>


<div>
Se realizan clases, prácticas y actividades
académicas.
</div>


<div class="flecha">
↓
</div>


<div>
Se controla el cumplimiento académico
del estudiante.
</div>


<div class="flecha">
↓
</div>


<div>
<strong>Resultado:</strong>
Ciclo académico desarrollado según la planificación
universitaria.
</div>



</div>





<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículos 24 - 36.
</p>



`;

break;









// =================================================
// EVALUACIÓN GENERAL DEL ALUMNO
// =================================================


case "evaluacionGeneral":


contenido = `


<h2>📊 Evaluación académica</h2>



<h3>¿Qué es?</h3>


<p>
Es el proceso mediante el cual se mide el aprendizaje
y desempeño del estudiante durante el desarrollo
de una asignatura.
</p>




<h3>🔄 Desarrollo del proceso</h3>


<div class="flujo">



<div>
Se aplican las evaluaciones establecidas
en el sílabo.
</div>


<div class="flecha">
↓
</div>


<div>
Se registran las calificaciones obtenidas
por el estudiante.
</div>


<div class="flecha">
↓
</div>


<div>
Se calcula el resultado final del curso.
</div>


<div class="flecha">
↓
</div>


<div>
Si corresponde, el estudiante puede acceder
a evaluaciones complementarias.
</div>


<div class="flecha">
↓
</div>


<div>
<strong>Resultado:</strong>
Curso aprobado o desaprobado según evaluación.
</div>



</div>





<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículos 37 - 49.
</p>



`;

break;









// =================================================
// PÉRDIDA Y RECUPERACIÓN DE GRATUIDAD
// =================================================


case "gratuidad":


contenido = `


<h2>💰 Pérdida y recuperación de gratuidad</h2>



<h3>¿Qué es?</h3>


<p>
Es la regulación relacionada con el beneficio de
gratuidad de estudios y las condiciones que pueden
afectar su aplicación.
</p>




<h3>🔄 Desarrollo del proceso</h3>


<div class="flujo">



<div>
El estudiante mantiene el beneficio de gratuidad
durante su formación académica.
</div>


<div class="flecha">
↓
</div>


<div>
Se evalúa la situación académica del estudiante.
</div>


<div class="flecha">
↓
</div>


<div>
En caso de desaprobación, se aplican las
disposiciones correspondientes.
</div>


<div class="flecha">
↓
</div>


<div>
<strong>Resultado:</strong>
Aplicación del beneficio según condición académica.
</div>



</div>





<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículos 53 - 54.
</p>



`;

break;









// =================================================
// ACTIVIDADES EXTRACURRICULARES
// =================================================


case "extracurricular":


contenido = `


<h2>🎭 Actividades extracurriculares</h2>



<h3>¿Qué es?</h3>


<p>
Son actividades complementarias que forman parte
de la formación integral del estudiante y permiten
el reconocimiento de créditos académicos.
</p>




<h3>🔄 Desarrollo del proceso</h3>


<div class="flujo">



<div>
La universidad organiza o reconoce actividades
extracurriculares.
</div>


<div class="flecha">
↓
</div>


<div>
El estudiante participa en las actividades
establecidas.
</div>


<div class="flecha">
↓
</div>


<div>
Se realiza la acreditación correspondiente.
</div>


<div class="flecha">
↓
</div>


<div>
Se reconocen los créditos obtenidos.
</div>


<div class="flecha">
↓
</div>


<div>
<strong>Resultado:</strong>
Actividades acreditadas como parte de la formación
universitaria.
</div>



</div>





<h3>📚 Referencia normativa</h3>


<p>
Compendio de Normas Académicas UNFV.
<br>
Artículos 55 - 61.
</p>



`;

break;





}


// =================================================
// MOSTRAR INFORMACIÓN EN PANTALLA
// =================================================


let zona = document.getElementById("informacionProceso");


if(zona){

zona.innerHTML = contenido;

}



}
