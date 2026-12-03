import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-profile-card',
  styleUrl: './profile-card.css',
  templateUrl: './profile-card.html',
})
export class ProfileCard {
  cardTitle = 'My Focus';
  description = 'I am currently developing my knowledge of frontend and backend technologies. I enjoy turning ideas into practical web projects, improving my problem-solving skills, and learning how to build applications that are useful and easy to navigate.';
}