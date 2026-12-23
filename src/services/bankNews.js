export const news=[
['Metagross','El PokéBank declara una crisis monetaria','📢 Comunicado del PokéBank: Demasiados Meowth han estado usando Día de Pago y la región se llenó de monedas. Metagross hizo 4,096 cálculos y concluyó que esto ya es inflación. A partir del 1 de enero de 2027 habrá nuevas reglas en el Game Corner. Los detalles son clasificados.'],
['Meowth','El principal sospechoso declara','Meowth asegura que desconocía las consecuencias macroeconómicas de Día de Pago. «En mi defensa, es un movimiento de tipo Normal, no de tipo Delito Financiero».'],
['Delibird','Auditoría navideña','Delibird ha sido interrogado por distribuir regalos sin declarar su procedencia fiscal. El PokéBank suspende la investigación hasta después de Navidad. Incluso Metagross tiene corazón. Probablemente.'],
['Snorlax','Siesta Fiscal','La reunión de emergencia ha sido aplazada porque Snorlax se quedó dormido sobre los documentos oficiales.'],
['Psyduck','Informe de los expertos','Psyduck fue contratado como asesor económico. Tras revisar las cuentas, su dolor de cabeza fue clasificado como indicador macroeconómico.'],
['Alakazam','Predicciones económicas','Alakazam afirma haber previsto la crisis. No avisó antes porque utilizó Premonición y el ataque todavía no había surtido efecto.'],
['Ditto','Alerta de falsificación','Ditto intentó transformarse en una PokéCoin. Transformación no constituye una política monetaria autorizada. Feliz Día de los Inocentes.'],
['Slowpoke','Declaraciones del portavoz','Slowpoke acaba de enterarse de la crisis. Ha convocado una rueda de prensa urgente para el pasado 22 de diciembre.'],
['Equipo Rocket','Rescate económico rechazado','¡Prepárense para los problemas financieros! ¡Y más vale que teman a los intereses! El PokéBank les recomienda buscar un empleo formal.'],
['Metagross','Fin de la investigación','Tras 40,960 cálculos, nueve reuniones, seis interrogatorios y una siesta de Snorlax, Metagross ha firmado la reforma monetaria. Los documentos serán desclasificados a las 00:00. Feliz año nuevo y una inflación que no sea supereficaz.']];
export function newsIndex(now=new Date()){const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Mexico_City',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);return day>='2026-12-22'&&day<='2026-12-31'?Number(day.slice(-2))-22:-1;}
