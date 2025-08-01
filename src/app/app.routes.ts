import { Routes } from '@angular/router';
import { Home } from '../Components/home/home';
import { About } from '../Components/about/about';
import { Contact } from '../Components/contact/contact';
import { Notfound } from '../Components/notfound/notfound';
import { Portfolio } from '../Components/portfolio/portfolio';

export const routes: Routes = [
 {path:'',redirectTo:"home",pathMatch:"full"},  
{path:'home',component:Home,title:'Home'},
{path:'about',component:About,title:'About'},
{path:'contact',component:Contact,title:'Contact'},
{path:'portfolio',component:Portfolio,title:'Portfolio'},
{path:"**",component:Notfound,title:'NotFound'}
];
