import { Component, inject, OnInit } from '@angular/core';
import { FavoritesFacadeService } from '../../services/favorites-facade/favorites-facade';
import { PriceWebSocketService } from '../../../../core/services/websocket/price-websocket';
import { WebSocketConnectionFactory } from '../../../../core/services/websocket/websocket-connection-factory';

@Component({
  selector: 'app-favorites',
  imports: [],
  providers: [
    FavoritesFacadeService,
    PriceWebSocketService,
    WebSocketConnectionFactory,
  ],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss',
})
export class FavoritesTabComponent implements OnInit {

  facadeService = inject(FavoritesFacadeService);


  ngOnInit(): void {
    this.facadeService.connectAndSubscribe();
  }

}
