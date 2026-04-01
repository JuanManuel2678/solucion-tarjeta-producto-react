
import './App.css'

function App() {


  return (
    <>
    <body>
    <div class="container">
      <div class="container-1">
        <img
          src="/public/image-product-desktop.jpg"
          alt="imagen-producto"
        />
      </div>

      <section class="container-2" >

        <article class="title" >
          perfume
        </article>

        <article class="title-2">
          <h1>Gabrielle Essence Eau De Parfum</h1>
        </article>

        <article class="text-description">
          <p >
            A floral, solar and voluptuous interpretation composed by 
            Olivier Polge, Perfumer-Creator
            for the House of CHANEL.
          </p>
        </article>

        <article class="price" >
          <p class="p-1">$149.99</p>
          <p class="p-2">$169.99</p>
        </article>

        <button >
          <img
            src="/public/shoping.svg"
            alt="Shopping Cart Icon"
          />
          Add to Cart
        </button>
      </section>
    </div>
  </body>
    </>
  )
}

export default App
