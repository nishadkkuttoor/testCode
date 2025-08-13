import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-category-fee',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './category-fee.component.html',
  styleUrl: './category-fee.component.css',
})
export class CategoryFeeComponent {
  otherFeeCategories = [
    {
      id: '',
      category: '',
      paymentType: 0,
      feeCollectionInterval: 1,
      fee: 0,
      addToAll: false,
      edit: false,
    },
  ];

  addCategory() {
    this.otherFeeCategories.push({
      id: '',
      category: '',
      paymentType: 0,
      feeCollectionInterval: 1,
      fee: 0,
      addToAll: false,
      edit: false,
    });
  }

  removeCategory(index: number) {
    this.otherFeeCategories.splice(index, 1);
  }
  clampFee(value: number): number {
    return Math.max(0, value);
  }

  clampMonths(value: number): number {
    return Math.max(1, value);
  }
  editCategory(category: any) {
    category.edit = true;
  }
}
