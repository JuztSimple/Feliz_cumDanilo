const b_continuar = document.querySelector('.b-continue')
const modal_alert = document.querySelector('.modal') 
const si = document.querySelector('.sip')
const no = document.querySelector('.nop')

const modal_noresponse = document.querySelector('.modal-res-no')

const container = document.querySelector('.content')

b_continuar.addEventListener('click',()=>{
    modal_alert.classList.add('modal-show')
})

no.addEventListener("click",()=>{
    modal_alert.classList.remove('modal-show')
    modal_noresponse.classList.add('modal-show')

})

si.addEventListener('click',()=>{
    modal_alert.classList.remove('modal-show')
    container.innerHTML = 
    `
     <div class="carta-completa">
        <div class="img-chihiro">
            <img src="./icons/chihiro.png" alt="">
        </div>
        <div class="img-howl">
            <img src="./icons//howl.png" alt="">
        </div>
        <div class="img-totoro">
            <img src="./icons/flower-totoro.png" alt="">
        </div>
        <div class="texto-principal">
            <p>Para Danilo, quien de un tiempo para acá parece ser mi único soporte para no caer en la locura, quien en mis momentos más solitarios me hizo apreciar lo lindo que es recorrer Bogotá a pie, y a quien le agradezco por enseñarme lo que es ser un buen amigo.</p>
            <p>A veces desearía que fuera mucho más fácil expresar como me siento, aunque no lo parezca soy un chico demasiado temeroso y alguien quien se dejó influenciar por la idea que los demás tienen de él, creía que solo siendo esa persona iba a ser aceptado por otras personas, iba a ser merecedor de cariño y aprecio, que equivocado estaba.</p>
            <p>Hace un año tome una decisión difícil, un poco impulsiva no te voy a mentir, tome la decisión de que haría las cosas diferentes, esta vez no hacerlo por cómo me verían los demás sino porque en verdad me gustaría,  y de que intentaría aunque fuera difícil, aunque lo más probable es que me dijeran que no, iba a volver a estudiar, y fuiste de las primeras personas y de las pocas personas a las que les conté, la decisión que había tomado, dejar un trabajo estable desde casa con buen salario, para arriesgarme a la nada, realmente tenía miedo de contarle a alguien mas, pues si fallaba no sabía cómo me verían ellos y que te lo dijera, habla muy bien de como me siento contigo y de la clase de persona que eres para mi.</p>
            <p>Así que en este día tan especial como lo es tu cumpleaños, quiero agradecerte por todo lo que has hecho por mí, y quiero recordarte varias cosas que siento que has olvidado.</p>
            <p>Algo que admiro mucho de ti es tu capacidad para seguir, desde que saliste del colegio no has dejado de intentar las cosas, no has dejado de ser recursivo, has intentado en caminos que te gustan, y en otros que tal vez no tanto, pero has sabido enfrentar esos momentos, lamento que muchas veces no haya salido como querías, ciertamente tú te mereces muchas cosas, pero siento que en algún momento si pude llegar a sentir celos de ti, pues a diferencia de lo que tu hacias, yo decidí rendirme y coger el camino fácil.</p>
            <p>Te agradezco por haber estado allí siempre que te necesite, y lamento no haber podido estar cuando me necesitabas realmente –creo que te has dado cuenta, pero no soy tan buen amigo como parezco– agradezco las largas caminatas por Bogotá, y los planes que terminaban en la otra punta de nuestro plan inicial, agradezco las charlas de cualquier cosa durante los trayectos, y el tour por casi toda la ciudad –aún nos falta mucho por explorar ¿no crees?-- agradezco la confianza que tuviste en mi para contarme los problemas por los que pasabas, agradezco que te sintieras tan cómodo para contarme lo que querías y lo que no, lo que te aterra y los sueños que tienes.</p>
            <p>Gracias por cada uno de los momentos que hemos vivido, por almorzar conmigo en la nacho, y dejarme hacerte un tour, gracias por visitarme allí, y tan solo disfrutar de todo, gracias porque sino fuera por las aventuras que planteas, jamas hubieramos compartido un perro de 10 mil, gracias por mostrarme tus lugares favoritos de la ciudad y por incluirme en tus planes, gracias por cambiar esa idea en mi de que sin dinero no se pueden hacer salidas chimbas, claro que se pueden siempre que tu seas el que las planee, gracias por llevarme a la Luis Angel, y gracias por la exposición de arte que vimos, gracias por escucharme y por haberme enviado la oferta de trabajo de RGIS, fue increíble haber podido trabajar contigo en ese momento, siendo sincero no creí que compartiría con alguien ese momento, y gracias por las mañanas en las que saliendo del trabajo compartimos un té o un tinto, y esa vez aunque no pudimos ir a chia, me llevaste al Andino para que pudiéramos tomarnos el té y compartir un momento antes de volver a casa –ese día estaba triste la verdad, pero fue más ameno contigo–, o esa vez que terminamos en la Javeriana y que llovio todo el día, gracias por la sombrilla, eres el mejor.</p>
            <p>Asi que Danilo espero todos esos momentos también hayan significado algo para ti –se que con William los hubieras pasado mejor, perdón–, te agradezco porque sin ti no hubiera podido vivir ninguno de ellos como los viví, siendo yo mismo, gracias por permitirme ser yo, , te agradezco porque ha sido muy divertido siempre salir contigo, por las risas y por esos momentos no tan buenos pero que hay que vivir.</p>
            <p>Y en este tu cumpleaños te deseo mucha fuerza, la vida es dificil lo se, puede ser desalentadora a veces, pero si en este mundo con tanta mierda estas tu, no puede ser tan malo, tal vez estés cansado de muchas cosas, asi que tambien espero que esa fuerza te permite elegir un camino y hacer lo posible por quedarte en el, y aunque te salgas quiero que sepas que estaré ahí para ayudarte a levantarte, que estaré ahí para cuando lo logres, o cuando falles, te ayudare en ambos casos. Como en un principio te dije, si quieres estudiar para la nacho, yo te ayudare, no tienes que pagarme ni nada, lo haré con gusto, si pasas o pierdes no importara, escuchare como te sientes e iremos a comer un perro de 10 mil para levantar los ánimos y seguir, la vida no es fácil pero que sepas que te apoyare en lo que mas pueda.</p>
            <p> Feliz cumpleaños Danilo y nuevamente muchas gracias por todo, eres un gran amigo, y una persona increible, te mereces el mundo entero,te aprecio un montón y gracias por todo lo que me has dado y por todos los momentos en los que has estado ahí, espero de verdad poder de alguna manera recompensarte todo eso, gracias por aceptar mi humilde pagina web, aunque se que William lo hubiera hecho mejor.</p>
        </div>
    </div>   
    `
})

