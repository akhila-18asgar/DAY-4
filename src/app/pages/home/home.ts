import { Component } from '@angular/core';
import { Navbar } from "../../components/navbar/navbar";
import { Carousal } from "../../components/carousal/carousal";
import { Card } from "../../components/card/card";
import { Footer } from "../../components/footer/footer";

@Component({
  selector: 'app-home',
  imports: [ Carousal, Card],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
