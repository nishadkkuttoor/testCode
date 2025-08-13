import { CommonModule } from '@angular/common';
import {
  HttpClient,
  HttpClientModule,
  HttpErrorResponse,
  HttpHeaders,
} from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'app-icici-gateway',
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './icici-gateway.component.html',
  styleUrl: './icici-gateway.component.css',
})
export class IciciGatewayComponent implements OnInit {
  customerName: string = 'Jhon';
  merchantId: any = 'T_03342';
  merchantTxnNo: any = '3343434';
  amount: number = 300;
  payType: any = '0';
  customerEmailID: string = 'test@gmail.com';
  currencyCode: any = '356';
  customerMobileNo: string = '918087056499';
  transactionType: any = 'SALE';
  returnURL: any = 'https://gateway.test.kayool.com/classroom-service/public/v1/icici/payments/info';
  txnDate: any = '';
  secureHash: any = '';
  formattedJson: any = {};
  constructor(private http: HttpClient) {}
  ngOnInit(): void {
    let now = new Date();

    const formatted =
      now.getFullYear().toString() +
      String(now.getMonth() + 1).padStart(2, '0') +
      String(now.getDate()).padStart(2, '0') +
      String(now.getHours()).padStart(2, '0') +
      String(now.getMinutes()).padStart(2, '0') +
      String(now.getSeconds()).padStart(2, '0');
    this.txnDate = formatted;

    let payload = {
      merchantId: this.merchantId,
      merchantTxnNo: this.merchantTxnNo,
      amount: this.amount,
      currencyCode: this.currencyCode,
      payType: this.payType,
      customerEmailID: this.customerEmailID,
      transactionType: this.transactionType,
      returnURL: this.returnURL,
      txnDate: this.txnDate,
      customerMobileNo: this.customerMobileNo,
      secureHash: this.secureHash,
    };

    this.formattedJson = payload;
  }

  submit() {
    let keyString =
      this.amount +
      this.currencyCode +
      this.customerEmailID +
      this.customerMobileNo +
      this.merchantId +
      this.merchantTxnNo +
      this.payType +
      this.returnURL +
      this.transactionType +
      this.txnDate;

    console.log('keyString_', keyString);
    console.log('txnDate_', this.txnDate);

    this.secureHash = this.hmacDigest(keyString, 'abc');
    const payload = {
      merchantId: this.merchantId,
      merchantTxnNo: this.merchantTxnNo,
      amount: this.amount,
      currencyCode: this.currencyCode,
      payType: this.payType,
      customerEmailID: this.customerEmailID,
      transactionType: this.transactionType,
      returnURL: this.returnURL,
      txnDate: this.txnDate,
      customerMobileNo: this.customerMobileNo,
      secureHash: this.secureHash,
    };
    this.formattedJson = payload;
    return;
    this.paymet(payload).subscribe(
      (res) => {
        console.log(res);
      },
      (err: HttpErrorResponse) => {
        console.log(err);
      }
    );
  }

  paymet(payload: any) {
    let url = 'https://qa.phicommerce.com/pg/api/v2/initiateSale';
    // const headers = new HttpHeaders({ Secretkey: 'abc' });
    // { headers: headers }
    //
    return this.http.post(url, payload);
  }

  hmacDigest(msg: string, keyString: string): string {
    const digest = CryptoJS.HmacSHA256(msg, keyString);
    return digest.toString(CryptoJS.enc.Hex);
  }
}
