import { Component } from '@angular/core';
import { Home } from "../home/home";
import { Form } from "../../components/form/form";
import { Footer } from "../../components/footer/footer";
import { Navbar } from "../../components/navbar/navbar";
import { map } from 'rxjs';
import { Map } from '../../components/map/map';

@Component({
  selector: 'app-contact',
  imports: [ Map, Form,],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

}
