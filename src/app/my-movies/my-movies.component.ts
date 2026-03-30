import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { LocalStorageServiceService } from '../services/local-storage-service.service';
import { StorageName } from '../common.enum';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-movies',
  imports: [FormsModule],
  templateUrl: './my-movies.component.html',
  styleUrl: './my-movies.component.css'
})
export class MyMoviesComponent implements OnInit {
  showMoviesList = false;
  myMoviesList: any = [];
  myMoviesModel: any = {};
  seartchTerm: any = '';
  moviesStatus = [
    { name: 'Hit', id: 'hit' },
    { name: 'Flop', id: 'flop' },
    { name: 'Super Hit', id: 'super-hit' },
    { name: 'Average', id: 'average' },
    { name: 'Select Status', id: '0' },
  ];

  pageSize = 25;
  paginationOption = [
    { name: '25', id: 25 },
    { name: '50', id: 50 },
    { name: '100', id: 100 },
    { name: 'All', id: 0 },
  ];
 @ViewChild('AddEditForm', { static: false }) AddEditForm!: NgForm;

  constructor(public localStorageService: LocalStorageServiceService,private toastr: ToastrService,public router : Router) { };

  ngOnInit(): void {
    this.loadData();
  };

  loadData(): void {
    const moviesListFromStorage :any = this.localStorageService.getItem<{}>(StorageName.MY_MOVIES_LIST);
    if (moviesListFromStorage) {
     const filteredData = this.getFirstNItems(moviesListFromStorage, this.pageSize);
     this.myMoviesList = filteredData;
    }
  };

  getFirstNItems<T>(arr: T[], n: number): T[] {
    if (!Array.isArray(arr)) {
      throw new Error("Input must be an array");
    }
    if (n < 0) {
      throw new Error("Number of items to filter must be non-negative");
    }
    return arr.slice(0, n);
  }

  navigateToMoviesList() {
    this.showMoviesList = true;
  };

  filterData(event: any) {
    this.seartchTerm = event;
    var moviesList : any = this.localStorageService.getItem<{}>(StorageName.MY_MOVIES_LIST);
    if(this.seartchTerm){
      this.myMoviesList = moviesList?.filter((m: any) => m.title.toLowerCase().includes(this.seartchTerm.toLowerCase()));
    }else{
      this.loadData();
    }
  }

  addMoviesInList() {
    if(this.AddEditForm?.valid){
      this.myMoviesModel.id = !Number(this.myMoviesModel?.id) ? this.myMoviesList?.length + 1 : this.myMoviesModel?.id;
      const presentMovieIndex = this.myMoviesList?.find((n: any) => n.id === this.myMoviesModel.id);
      if (presentMovieIndex) {
        this.myMoviesList[this.myMoviesList.indexOf(presentMovieIndex)] = this.myMoviesModel;
        this.toastr.success('Movie Updated Successfully');
      } else {
        this.myMoviesList.push(this.myMoviesModel);
        this.toastr.success('New Movie Added Successfully');
      }
      this.localStorageService.setItem(StorageName.MY_MOVIES_LIST, this.myMoviesList);
      this.myMoviesModel = {};
    }else{
      this.toastr.error('Please Fill All Required Fields');
    }
  };

  clearForm() {
    this.myMoviesModel = {};
  };

  editMovie(movie: any) {
    this.myMoviesModel = { ...movie };
  };

  deleteMovie(movie: any) {
    const index = this.myMoviesList.findIndex((m: any) => m.id === movie.id);
    if (index !== -1) {
      this.myMoviesList.splice(index, 1);
      this.myMoviesList.forEach((n:any)=>{
        n.id = this.myMoviesList.indexOf(n) + 1;
      })
      this.localStorageService.setItem(StorageName.MY_MOVIES_LIST, this.myMoviesList);
      this.toastr.success('Movie Deleted Successfully');
    }
  };

  logOut(){
    this.localStorageService.setItem(StorageName.USER_CREDENTIALS, null);
    this.router.navigate(['/']);
  };

  onPageChange(event: any){
    this.pageSize = event;
    const moviesListFromStorage :any = this.localStorageService.getItem<{}>(StorageName.MY_MOVIES_LIST);
    const filteredData = this.getFirstNItems(moviesListFromStorage, this.pageSize);
     this.myMoviesList = filteredData;
  }

  ngOnDestroy(): void {
    this.localStorageService.setItem(StorageName.USER_CREDENTIALS, null);
  }
}
