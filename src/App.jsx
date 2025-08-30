import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div>
      <header>
        <h1>Cuidados Pro-Vida</h1>
    </header>

    <nav>
        <ul>
            <li><a href="login.html">Login</a></li>
            <li><a href="servicio.html">Servicios</a></li>
            <li><a href="#medicamentos">Contratacion</a></li>
        </ul>
    </nav>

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
