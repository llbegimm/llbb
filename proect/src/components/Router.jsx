import { createBrowserRouter } from 'react-router-dom'
import Layout from './layout/Layout'
import Product from './product/Product'
import Section2 from './section2/Section2'
import Footer from './footer/Footer'

export const MyRouter = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: 'pro',
                element: <Product />
            }
        ]
    },
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: 'sectionPage',
                element: <Section2 />
            }
        ]
    },
    
    //     path: '/',
    //     element: <Layout />,
    //     children: [
    //         {
    //             path: 'footer',
    //             // element: <Footer/>
    //         }
    //     ]
    // }


])