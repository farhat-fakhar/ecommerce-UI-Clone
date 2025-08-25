import React from 'react'
import styled from 'styled-components'
import Listing_header from './Listing_header'
import ShopProductFillter from './Shop_Product_Fillter/ShopProductFillter'
 
const ProductListing = () => {
  return (
    <Wrapper>
      <Listing_header/>
     <ShopProductFillter/>
    </Wrapper>
  )
}
const Wrapper=styled.div`
`
export default ProductListing
