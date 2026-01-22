import { useEffect, useState } from 'react';
import styled from 'styled-components' 
import SearchResult from './components/SearchResult/SearchResult';

export const BASE_URL = 'http://localhost:9000'


// obj inside array 
//  {
//     "name": "Boilded Egg",
//     "price": 10,
//     "text": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
//     "image": "/images/egg.png",
//     "type": "breakfast"
//   },



function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(null); 
  const [filteredData, setFilteredData] = useState(null); 

  const [selectedBtn, setSelectedBtn] = useState('all')

  useEffect(() => {
    
    const fetchFoodData = async () => {
    setLoading(true); 
    try{

  
    const response =  await fetch(BASE_URL)
    const json =  await response.json() 

    setLoading(false); 
    setData(json)
    setFilteredData(json)

   }

   catch(error) {
    console.log(error)
    setError("Unable to Fetch data ")
   }

  }

  fetchFoodData() 

  }, [])
  
    const filterfood = (type) =>{
      if (type==='all'){
        setFilteredData(data) ; 
        setSelectedBtn('all'); 
        return; 
      }

      const filter = data?.filter((food) => food.type.toLowerCase().includes(type.toLowerCase()))

      setFilteredData(filter)
      setSelectedBtn(type)


    }

    const searchFood = (e) => {
      const searchValue = e.target.value; 

      if (searchValue === "") {
        setFilteredData(null); 
      }

      const filter = data?.filter((food) => 
        food.name.toLowerCase().includes(searchValue.toLowerCase())
      ); 

      setFilteredData(filter)

    }



  if (error) return <div>{error}</div>; 
  if (loading) return <div> Loading </div>
  return(
    <>
    <Container>

      <TopContainer>
        <div className='logo'> 
          <img src="/logo.png" alt="logo" />
        </div>

        <div className='search'> 
          <input onChange={searchFood} type="text" placeholder='Search Food... ' />
        </div>

          </TopContainer>

          <FilterContainer> 
            <Button onClick={() => filterfood("all")}> All </Button>
            <Button onClick={() => filterfood("Breakfast")}> Breakfast </Button>
            <Button onClick={() => filterfood("Lunch")}> Lunch </Button>
            <Button onClick={() => filterfood("Dinner")}> Dinner </Button>
          </FilterContainer>

         
    </Container>

    <SearchResult data = {filteredData} /> 

    </>

  ); 



}; 


export default App; 


export const Container = styled.div`
max-width: 1200px;
margin: 0 auto; 
  
`; 

const TopContainer = styled.section`
  display: flex;
  min-height: 140px;
  justify-content: space-between;
  padding: 16px;
  align-items: center;

  .search{
    input {
      border: 1px solid red;
     border-radius: 5px;
     background-color: transparent;
     color: white;
     height: 40px;
     font-size: 16px;
     padding: 0 12px;

   &::placeholder
   {
      color: white; 
    
    }; 
    
    }
   
  }

`; 

const FilterContainer = styled.section`
  display: flex;
  justify-content: center ;
  align-items: center;
  gap: 14px;
  padding-bottom: 31px;


`; 

export const Button = styled.button`
  background-color: #FF4343;
  padding: 6px 12px;
  color: white;
  border: none;
  border-radius: 3px;
  font-size: 16px; 
  cursor: pointer;
  &:hover{
    background-color:#ed1919;
  }

`

