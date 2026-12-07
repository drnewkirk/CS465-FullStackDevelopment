import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {
  // The slideshow uses pictures stored under assets/images/slideshow.
  readonly slides = [
    { src: '/assets/images/slideshow/reef1.jpg', alt: 'Clear blue water over Gale Reef' },
    { src: '/assets/images/slideshow/kayak.jpg', alt: 'Kayaking on a tropical getaway' },
    { src: '/assets/images/slideshow/reef2.jpg', alt: 'A tropical reef destination' },
    { src: '/assets/images/slideshow/reef3.jpg', alt: 'A colorful coral reef' },
    { src: '/assets/images/slideshow/deluxe.jpg', alt: 'A deluxe tropical resort' },
    { src: '/assets/images/slideshow/first-class.jpg', alt: 'A first-class getaway' },
    { src: '/assets/images/slideshow/suite.jpg', alt: 'A resort suite' }
  ];

  // A signal tells Angular to refresh the picture when this number changes.
  currentSlide = signal(0);
  private slideTimer?: number;

  ngOnInit(): void {
    // Move to the next picture every few seconds.
    this.slideTimer = window.setInterval(() => {
      this.nextSlide();
    }, 4500);
  }

  ngOnDestroy(): void {
    // Stop the timer when the visitor leaves the home page.
    if (this.slideTimer !== undefined) {
      window.clearInterval(this.slideTimer);
    }
  }

  previousSlide(): void {
    // Wrap around to the last picture when moving back from the first.
    this.currentSlide.update(index =>
      (index - 1 + this.slides.length) % this.slides.length
    );
  }

  nextSlide(): void {
    // Wrap back to the first picture after the last one.
    this.currentSlide.update(index => (index + 1) % this.slides.length);
  }
}
