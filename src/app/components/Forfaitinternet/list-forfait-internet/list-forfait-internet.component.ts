import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ForfaitInternetDTO } from '../../../shared/models/Forfait-internet/forfait-internet.model';
import { ForfaitInternetService } from '../../../shared/services/forfait-internet/forfait-internet-service.service';
import Swal from 'sweetalert2';
import { Operator } from '../../../shared/models/operateur/operator.model';
import { OperateurService } from '../../../shared/services/operateur/operateur.service';

@Component({
  selector: 'app-list-forfait-internet',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    HttpClientModule,
    RouterModule,
  ],
  templateUrl: './list-forfait-internet.component.html',
  styleUrls: ['./list-forfait-internet.component.css'] 
})
export class ListForfaitInternetComponent implements OnInit {
  forfaits: ForfaitInternetDTO[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 5;
  operatorsMap: { [id: number]: Operator } = {};

  constructor(
    private forfaitService: ForfaitInternetService,
    private router: Router,
    public operateur: OperateurService
    
  ) {}

  ngOnInit(): void {
  this.forfaitService.getAllForfaits().subscribe({
    next: (data) => {
      this.forfaits = data;
      this.loadOperators();
    },
    error: (err) => {
      console.error('Erreur lors du chargement des forfaits', err);
    }
  });
}

loadOperators(): void {
  this.operateur.getAllOperators().subscribe({
    next: (operators) => {
      this.operatorsMap = {};
      for (const operator of operators) {
        this.operatorsMap[operator.idOperateur] = operator;
      }
    },
    error: (err) => {
      console.error('Erreur lors du chargement des opérateurs', err);
    }
  });


}}
