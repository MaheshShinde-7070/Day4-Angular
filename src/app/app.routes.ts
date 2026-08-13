import { Routes } from '@angular/router';
import {Home } from './home/home';
import{About} from './about/about'
import { Students } from './students/students';
import { StudentDetails } from './student-details/student-details';
import { authGuard } from './auth-guard';
import { Profile } from './profile/profile';
import { StudentList } from './student-list/student-list';
import { StudentInfo } from './student-info/student-info';

export const routes: Routes = [
    {
        path:'',
        component:Home
    },
    {
        path:'about',
        component:About
    },
    {
        path:'students',
        component:Students,
        canActivate:[authGuard],
        children:[
            {
                path:'list',
                component: StudentList
            },
            {
                path:'details',
                component:StudentInfo
            }
        ]

    },
    {
        path:'student/:id',
        component:StudentDetails
    },
    {
        path:'profile',
        loadComponent: ()=>
            import('./profile/profile').then(m=>m.Profile)
    }

];
