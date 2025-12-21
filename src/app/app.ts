import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Carousal } from "./components/carousal/carousal";
import { Card } from "./components/card/card";
import { Footer } from "./components/footer/footer";
import { Navbar } from "./components/navbar/navbar";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('project');
}
