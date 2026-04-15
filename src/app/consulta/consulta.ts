import { Component, OnInit, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { ClienteService } from '../cliente.service';
import { Cliente } from '../cadastro/cliente';
import { CommonModule, ɵnormalizeQueryParams } from '@angular/common';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';



@Component({
  selector: 'app-consulta',
  imports: [MatIconModule,
    MatCardModule, 
    FlexLayoutModule, 
    MatInputModule,
    FormsModule, 
    MatButtonModule,
    CommonModule,
    MatTableModule],
    
    
  templateUrl: './consulta.html',
  styleUrl: './consulta.css',
})
export class Consulta implements OnInit {

  nomeBusca: string = '';
  listaClientes: Cliente[] = [];
  colunasTable: string[] =["id", "nome", "cpf", "email", "datanascimento", "acoes", "deletar"];
  snack: MatSnackBar= inject(MatSnackBar);
  
  

  constructor(private service: ClienteService,
    private router: Router
  ) { 

  }

  ngOnInit(): void {
    this.listaClientes = this.service.pesquisarClientes('');
  }

  pesquisar(){
    this.listaClientes =this.service.pesquisarClientes(this.nomeBusca);

  }

  preparaEditar(id: string){
    this.router.navigate(['/cadastro'], {queryParams: {"id": id}});

  }

  preparaDeletar(cliente: Cliente){
    cliente.deletando = true;
  }

  deletar(cliente: Cliente){
    this.service.deletar(cliente);
    this.listaClientes = this.service.pesquisarClientes('');
    this.snack.open("Cliente deletado com sucesso.", "ok");
    
  }
}
