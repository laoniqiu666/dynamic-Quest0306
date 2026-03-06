import { Routes } from '@angular/router';
import { TestComponent } from './@test/test/test.component';
import { OneComponent } from './@components/@components/one/one.component';
import { TwoComponent } from './@components/@components/two/two.component';
import { ThreeComponent } from './@components/@components/three/three.component';


export const routes: Routes =  [
  { path: "one", component: OneComponent },
  { path: "two", component: TwoComponent },
  { path:"three", component: ThreeComponent},
  {path:"test",component:TestComponent},
];
