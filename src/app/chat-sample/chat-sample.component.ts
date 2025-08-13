import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
@Component({
  standalone: true,
  selector: 'app-chat-sample',
  imports: [CommonModule, FormsModule, InfiniteScrollModule],
  templateUrl: './chat-sample.component.html',
  styleUrl: './chat-sample.component.css',
})
export class ChatSampleComponent implements AfterViewInit {
  @ViewChild('chatScroll') chatScroll!: ElementRef;
  allMessages: any[] = [];
  messages: any[] = [];
  pageSize = 30;
  pageIndex = 0;
  scrollToMsgId: string | null = null;
  isScrollingUp = false;
  newMessage = '';

  ngAfterViewInit() {
    this.generateFakeMessages();
    this.loadMore();
    setTimeout(() => this.scrollToBottom(), 0);
  }

  ngAfterViewChecked() {
    if (this.scrollToMsgId) {
      const msg = document.getElementById(this.scrollToMsgId + '_msg');
      if (msg) {
        msg.scrollIntoView({ behavior: 'auto', block: 'start' });
        this.scrollToMsgId = null;
        setTimeout(() => (this.isScrollingUp = false), 150);
      }
    }
  }

  generateFakeMessages() {
    for (let i = 0; i < 500; i++) {
      this.allMessages.unshift({
        messageID: 'msg_' + i,
        sender: i % 2 === 0 ? 'Alice' : 'Bob',
        message: i % 2 === 0 ? `Hi Bob #${i}` : `Hey Alice! #${i}`,
      });
    }
  }

  loadMore() {
    const start = this.pageIndex * this.pageSize;
    const end = start + this.pageSize;
    const newBatch = this.allMessages.slice(start, end);
    if (newBatch.length > 0) {
      this.messages = [...newBatch, ...this.messages];
      this.pageIndex++;
    }
  }

  onScrollUp() {
    if (this.messages.length) {
      this.scrollToMsgId = this.messages[0].messageID;
      this.isScrollingUp = true;
      this.loadMore();
    }
  }

  sendMessage() {
    const trimmed = this.newMessage.trim();
    if (!trimmed) return;

    const msg = {
      messageID: 'msg_' + Date.now(),
      sender: 'Alice',
      message: trimmed,
    };
    this.messages.push(msg);
    this.newMessage = '';
    setTimeout(() => this.scrollToBottom(), 0);
  }

  scrollToBottom() {
    if (this.chatScroll?.nativeElement) {
      this.chatScroll.nativeElement.scrollTop =
        this.chatScroll.nativeElement.scrollHeight;
    }
  }
}
