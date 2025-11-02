import React from 'react';
import {  Card, Carousel, Col, Row } from 'antd';
import './layout.css';
const { Meta  } = Card 


const AntdLayout  = () => (
<>
    <Carousel arrows dotPosition="left" infinite={true} autoplay={true}>
     <div className='banner1'>
    <h1 className='text-danger text-center container p-5'><strong>The Man's  World  </strong></h1> 
       <p className='text-center text-bg-warning'>There is no one greater than father, not even himself, not even God</p>
    <p className='container p-5 text-center text-success'>Is there anything greater than the male ego in this world? The male ego is greater than even desires. A man giving up his ego means there is no one dearer to him in this world. And when a man bows down for someone, his knees get bruised, and a man bows down for whom? He bows down only for love.</p>   
       </div>
      <div className='banner2'>
        <h2 className='text-danger text-center container p-5'> <strong>Thought</strong> </h2>
        <p className='container p-5 text-secondary  '>When women were harassed, all three were destroyed " Ravana, Kaurava and Kansa " When #RAJPUT  were harassed, all were destroyed " wealth, glory and lineage".</p>
        <p className='text-center text-bg-success'>I went to see the bad, but I did not find anyone bad, whatever I saw, there was no one worse than me. </p>
      </div>
       <div className='banner3'></div>
        <div className='banner4'></div>
    </Carousel>

  <div className='main'>
            <Row gutter={16}>
    <Col span={8}>
      <Card
    hoverable
     
    cover={<img alt="example" src="https://i.pinimg.com/736x/72/0a/35/720a357947f64c74c2a93ec090fb15b6.jpg" />}
  >
    <Meta title="Real Aura" description=  "When everyone gives You respect, When you say's your father name."  />
  </Card>
   
    </Col>
    <Col span={8}>

      <Card
    hoverable
    cover={<img alt="example" src="https://i.pinimg.com/736x/a4/b6/0d/a4b60dfb41c8c911e0c0a8fb1abee81e.jpg" />}
  >
    <Meta title =" " description = <strong>  " If you can't slap, if you can't touch your woman wherever you want, if you can't kiss, you can't use cuSS words I, don't see the emotion there" </strong> />
  </Card>
  
    </Col>
    <Col span={8}>
      <Card
    hoverable
    cover={<img alt="example" src=" https://i.pinimg.com/736x/cc/3b/a7/cc3ba79eebf6837dbf18add876bc61a1.jpg" />}
  >
    <Meta title=" " description= <strong> " A man without ego  and enemy, is like a Eunuch with a man character " </strong> />
  </Card>
   
    </Col>
  </Row>
    </div>      

  </>
);

export default AntdLayout;