import React, { useEffect,useState } from 'react'
import Slider from 'react-slick'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import img from './image/pic.jpeg';
import img1 from './image/pic2.jpeg';
import Products from './Products'
import axios from 'axios'
import CreateProduct from './CreateProduct';


function Banner() 
{
       var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const products = [
    {
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"
    },
    {
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },
    {
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },
    {
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },
    {
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },
    {
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },
    {
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },
    {
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"
      
    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },{
      name: "wired earphone",
      description: "voefnfknkdfn kkjhskhonr",
      price: 100,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuXtTxXjKJegu7spQcP4ymQjbDNbnOyov0OLN7PccFdsJu2gR745PBOXP6v73YDb6pNBGBBfSOrepXf5YCZhPFciAQ16wZRB7JkOm-EeMLQkIiZl5gvVsr2Q"

    },

  ]

  const [allProducts, setallProducts] = useState([])

//  useEffect(async()=>{
//     const response = await axios.get("http://localhost:5000/allproducts");
//     console.log(response.data);
//  },[])

  return(
    <>
    <div>
        <Slider {...settings}>
      <div>
        <img src={img} style={{ width: '100%', height: '650px', objectFit: 'cover' }}    />
      </div>
      <div>
      <img src={img1} style={{ width: '100%', height: '650px', objectFit: 'cover' }}    />
      </div>
      <div>
        <h3>3</h3>
      </div>
      <div>
        <h3>4</h3>
      </div>
      <div>
        <h3>5</h3>
      </div>
      <div>
        <h3>6</h3>
      </div>
    </Slider>
    </div>

    <CreateProduct />
    
    <Products  products={products} />
    </>
    

  )
}

export default Banner;