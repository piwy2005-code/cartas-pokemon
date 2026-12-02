// Prices are provisional; edit this catalog without changing checkout logic.
export const rewards=[
 ['snack','Antojo favorito','🍪',75,'Comida','Un snack o postre para compartir.'],
 ['music','DJ por un rato','♫',50,'En casa','Tú eliges la música de nuestra próxima tarde.'],
 ['drink','Bebida favorita','☕',75,'Comida','Una bebida que te apetezca.'],
 ['movie','Noche de películas','▣',120,'En casa','Película a tu elección y una tarde juntos.'],
 ['series','Maratón de series','▣',150,'En casa','Elige una serie para ver juntos.'],
 ['gaming','Dúo gamer','🎮',100,'En casa','Tú eliges un videojuego para jugar juntos.'],
 ['massage','Masaje relajante','♡',150,'Relax','Una invitación a un masaje de 15 minutos.'],
 ['dessert','Postre casero','🍰',180,'Comida','Un postre preparado por mí, a acordar.'],
 ['dinner','Cena especial','★',250,'Comida','Una cena preparada por mí; elegimos el menú.'],
 ['picnic','Picnic Pokémon','🌿',300,'Salidas','Planeamos un picnic juntos.'],
 ['walk','Paseo sorpresa','◆',180,'Salidas','Una pequeña aventura a un lugar que acordemos.'],
 ['date','Cita a tu elección','♥',350,'Salidas','Elige una idea de cita que nos apetezca a ambos.'],
 ['guitar','Tarde musical','♫',100,'En casa','Una tarde para tocar guitarra y escuchar música.'],
 ['photo','Recuerdo de aventura','📷',90,'Detalles','Elegimos una foto y preparo un recuerdo digital.'],
 ['letter','Carta sorpresa','✉',120,'Detalles','Una carta personalizada preparada por mí.'],
 ['gift','Caja misteriosa','?',500,'Detalles','Un pequeño regalo sorpresa.'],
 ['breakfast','Desayuno especial','☀',200,'Comida','Un desayuno preparado por mí.'],
 ['board','Noche de juegos','♟',130,'En casa','Juegos de mesa y snacks para compartir.'],
 ['craft','Taller creativo','✦',160,'En casa','Una actividad creativa juntos.'],
 ['icecream','Expedición por helado','❄',140,'Salidas','Una salida por helado o antojo.']
 ,['polar-cocoa','Chocolate caliente','☕',75,'Navidad','Chocolate preparado por mí.'],['polar-movie','Película navideña','▣',120,'Navidad','Una película y una tarde juntos.'],['polar-cookies','Galletas de invierno','🍪',150,'Navidad','Preparar galletas juntos.'],['polar-lights','Paseo de luces','✦',250,'Navidad','Una salida para ver luces navideñas.'],['polar-box','Caja de invierno','🎁',500,'Navidad','Un pequeño regalo sorpresa de invierno, elegido por Sarah y acordado al canjear. No es el regalo del 24.']
].map(([id,name,symbol,price,category,desc])=>({id,name,symbol,price:price*10,category,desc}));
