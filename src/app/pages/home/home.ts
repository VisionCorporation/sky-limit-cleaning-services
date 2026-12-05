import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LAUNDRY_PROCESS, SERVICES } from '../../data/constants/home.constants';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  public readonly services = SERVICES;
  public readonly laundryProcess = LAUNDRY_PROCESS;
}
