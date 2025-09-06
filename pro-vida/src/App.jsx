import proVidaLogo from './assets/ADRIANA.svg'
import nurseImg from './assets/nurse.svg'

import './App.css'

function App() {
  return (
    <div>
      <svg className='wave' width="1052" height="390" viewBox="0 0 1052 390" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M187.271 250.918L1 389V1H1051L814.457 42.8444C785.83 47.9085 758.651 59.1527 734.813 75.7936L639.978 141.997C613.95 160.168 583.971 171.881 552.519 176.17L279.351 213.421C245.991 217.97 214.319 230.868 187.271 250.918Z" fill="#E9F9F9" stroke="white"/>
        <path d="M177.728 221.105L1 342V1H1001L775.423 37.8242C748.32 42.2486 722.419 52.2071 699.333 67.0792L610.059 124.59C584.896 140.8 556.416 151.156 526.718 154.893L265.678 187.742C234.126 191.713 203.975 203.15 177.728 221.105Z" fill="#D6F4F3" stroke="white"/>
      </svg>
      <header>
        <img id="logo" src= {proVidaLogo} alt="proVidaLogo" />
        <nav>
          <ul>
            <li>Inicio</li>
            <li>Servicios</li>
            <li>Contacto</li>
          </ul>
        </nav>
        <button className="primario">Iniciar sesión</button>
      </header>

      <section className="hero">

        <div class="content">
          <div className="description">
            <p>Welcome To <span className='resaltado'>Health Care</span><br/> website provide <br/> the best services</p>
            <span>Anímate a pedir tu cita con nosotros</span>
          </div>
          <img id="nurseImg" src= {nurseImg} alt="proVidaLogo" />
        </div>

      </section>

    

    <div class="contenedor">
        <div class="columna">
          <h2>sobre nosotros</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque aliquid nemo explicabo, dignissimos obcaecati culpa atque voluptatum. Quae voluptates et libero! Dignissimos, voluptate? Reprehenderit maiores natus delectus illum pariatur! Cum ipsam obcaecati libero laboriosam praesentium voluptates natus, sapiente nesciunt nisi quasi nam culpa quam ratione voluptate beatae eum at! Soluta adipisci animi neque provident atque deleniti amet consectetur accusantium necessitatibus pariatur facere vero aliquam laboriosam voluptatibus et doloribus, labore eius eveniet ut fuga in. Sapiente dolorum quam aliquam, quas eos distinctio earum consectetur atque a. Neque aspernatur earum, fuga incidunt quisquam provident autem cumque. Obcaecati sit quia omnis accusamus non.</p>
        </div>
        <div class="columna">
          <h2>mision</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda magni veniam alias perspiciatis. Minus commodi qui natus pariatur consectetur perferendis animi quis eveniet ipsum sint reprehenderit magnam optio quaerat eligendi nisi nulla, facere ipsam praesentium. Voluptatibus aut libero mollitia cum. Ea incidunt architecto eius recusandae consequuntur tempora asperiores impedit illum eligendi aliquam, vero vitae eos dolor ratione voluptatem quibusdam esse ducimus eaque enim excepturi quos non. Facere harum ipsam illo cupiditate doloribus, inventore ullam magni doloremque reprehenderit optio, enim sunt quas aut blanditiis. Quas mollitia, fugit dolores qui praesentium deserunt necessitatibus sit veniam tempore repellendus quis. Nemo eius delectus quae?</p>
        </div>
        <div class="columna">
          <h2>vision</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam cumque voluptates libero iusto quo repudiandae, sed harum, porro laborum est repellendus! Reprehenderit labore quos quam alias rem sapiente sunt neque accusantium laudantium dicta cumque deserunt quibusdam voluptatem modi perspiciatis, nihil eos. Ipsam nemo perspiciatis fugit est ex aliquam minima. Fuga consectetur laboriosam facilis nisi ex eaque eius laudantium, illo porro eos vitae quo, officia et labore. Laudantium est maiores officia recusandae cumque odio exercitationem quibusdam, nulla laborum tenetur consequatur veniam voluptatibus nam aperiam commodi voluptatem minus totam unde. Quasi minus dicta at commodi corporis sit, veniam quae doloremque eveniet saepe.</p>
        </div>
    </div>
    <section id="personas">
        <div>
            <img src="fotos/adultomayor.jpg"></img>
            <h4>cuidado adulto mayor</h4>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex, fugiat.</p>
            
            
        </div>
        <div>
            <img src="fotos/vacuna.jpg"></img>
            <h4>vacunacion</h4>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Accusamus, facere.</p>
            
            
        </div>
        <div>
            <img src="fotos/enfermera.jpg"></img>
            <h4>enfermera</h4>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque, officiis?</p>
            
        </div>
    </section>

    <footer>
        <p>© 2025 Cuidados del Adulto Mayor</p>
    </footer>
    </div>
      )
}

export default App
