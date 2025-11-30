import { AfterViewInit, Component } from '@angular/core';
import { SplashComponent } from '../splash/splash.component';
import { AppConfig } from '../../../enums/app-data';
import { GlobalStatsService } from '../../services/global-stats/global-stats.service';
import { AssetPaths } from '../../../enums/asset-paths.enum';
import { SocialMediaLinksComponent } from '../../components/social-media-links/social-media-links.component';
import { AboutMeComponent } from '../../components/about-me/about-me.component';
import { AppRoutes } from '../../../enums/routes-data.enum';
import { ListOperateurComponent } from '../../components/operateur/list-operateur/list-operateur.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    SplashComponent,
    SocialMediaLinksComponent,
    AboutMeComponent,
    ListOperateurComponent,
    
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements AfterViewInit {
  public appConfig = AppConfig;
  public isAnimationPlayed: boolean;
  public assetPaths = AssetPaths;

  public selectedService: 'mobile' | 'internet' | 'gas' | 'electricity' | null =
    null;

  constructor(private _globalStatsService: GlobalStatsService) {
    this.isAnimationPlayed = this._globalStatsService.isSplashAnimationPlayed;
    this._globalStatsService.setCanonicalUrl(AppRoutes.HOME);
  }

  ngAfterViewInit(): void {
    this._playSplashAnimation();
  }

  private _playSplashAnimation(): void {
    setTimeout(() => {
      this._globalStatsService.isSplashAnimationPlayed = true;
      this.isAnimationPlayed = true;
    }, 3200);
  }

  public selectService(service: 'mobile' | 'internet' | 'gas' | 'electricity'): void {
    this.selectedService = service;
  }
}



