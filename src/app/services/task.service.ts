import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';


export interface Task {
  id: string;
  customerName: string;
  gender: 'M' | 'F';
  mobileNo: string;
  emailId: string;
  language: string;
  preferredTime: string;
  status: 'Completed' | 'Pending' | 'WIP' | 'Rescheduled';
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  constructor() {}

getTasks(): Observable<Task[]> {
  return of([
    {
      id: 'T-1001',
      customerName: 'Pintu Pal',
      gender: 'M',
      mobileNo: '+91 932******',
      emailId: 'pintu***@gmail.com',
      language: 'English',
      preferredTime: '10:00 AM IST',
      status: 'Completed'
    },
    {
      id: 'T-1002',
      customerName: 'Mallika Chawla',
      gender: 'F',
      mobileNo: '+91 704******',
      emailId: 'malli***@yahoo.com',
      language: 'English',
      preferredTime: '02:00 PM IST',
      status: 'Pending'
    },
    {
      id: 'T-1003',
      customerName: 'Swapnil Dhule',
      gender: 'M',
      mobileNo: '+91 984******',
      emailId: 'swap***@gmail.com',
      language: 'English',
      preferredTime: '11:30 AM IST',
      status: 'WIP'
    },
    {
      id: 'T-1004',
      customerName: 'Ritika Sharma',
      gender: 'F',
      mobileNo: '+91 887******',
      emailId: 'riti***@gmail.com',
      language: 'Hindi',
      preferredTime: '04:00 PM IST',
      status: 'Rescheduled'
    },
    {
      id: 'T-1005',
      customerName: 'Amit Verma',
      gender: 'M',
      mobileNo: '+91 912******',
      emailId: 'amit***@outlook.com',
      language: 'English',
      preferredTime: '09:00 AM IST',
      status: 'Completed'
    },

    /* ===== AUTO-GENERATED EXTRA DATA ===== */

    {
      id: 'T-1006',
      customerName: 'Neha Joshi',
      gender: 'F',
      mobileNo: '+91 981******',
      emailId: 'neha***@gmail.com',
      language: 'English',
      preferredTime: '01:00 PM IST',
      status: 'Pending'
    },
    {
      id: 'T-1007',
      customerName: 'Rahul Mehta',
      gender: 'M',
      mobileNo: '+91 998******',
      emailId: 'rahul***@gmail.com',
      language: 'Hindi',
      preferredTime: '03:00 PM IST',
      status: 'Completed'
    },
    {
      id: 'T-1008',
      customerName: 'Anjali Singh',
      gender: 'F',
      mobileNo: '+91 909******',
      emailId: 'anjali***@yahoo.com',
      language: 'English',
      preferredTime: '12:00 PM IST',
      status: 'WIP'
    },
    {
      id: 'T-1009',
      customerName: 'Vikas Patel',
      gender: 'M',
      mobileNo: '+91 888******',
      emailId: 'vikas***@gmail.com',
      language: 'Gujarati',
      preferredTime: '05:30 PM IST',
      status: 'Rescheduled'
    },
    {
      id: 'T-1010',
      customerName: 'Kavita Nair',
      gender: 'F',
      mobileNo: '+91 977******',
      emailId: 'kavita***@outlook.com',
      language: 'English',
      preferredTime: '10:30 AM IST',
      status: 'Completed'
    },

    {
      id: 'T-1011',
      customerName: 'Suresh Kumar',
      gender: 'M',
      mobileNo: '+91 966******',
      emailId: 'suresh***@gmail.com',
      language: 'Hindi',
      preferredTime: '06:00 PM IST',
      status: 'Pending'
    },
    {
      id: 'T-1012',
      customerName: 'Pooja Malhotra',
      gender: 'F',
      mobileNo: '+91 955******',
      emailId: 'pooja***@gmail.com',
      language: 'English',
      preferredTime: '09:30 AM IST',
      status: 'Completed'
    },
    {
      id: 'T-1013',
      customerName: 'Rohit Jain',
      gender: 'M',
      mobileNo: '+91 944******',
      emailId: 'rohit***@yahoo.com',
      language: 'English',
      preferredTime: '02:30 PM IST',
      status: 'WIP'
    },
    {
      id: 'T-1014',
      customerName: 'Sneha Iyer',
      gender: 'F',
      mobileNo: '+91 933******',
      emailId: 'sneha***@gmail.com',
      language: 'English',
      preferredTime: '11:00 AM IST',
      status: 'Completed'
    },
    {
      id: 'T-1015',
      customerName: 'Manish Agarwal',
      gender: 'M',
      mobileNo: '+91 922******',
      emailId: 'manish***@outlook.com',
      language: 'Hindi',
      preferredTime: '04:30 PM IST',
      status: 'Pending'
    },

    {
      id: 'T-1016',
      customerName: 'Arjun Rao',
      gender: 'M',
      mobileNo: '+91 911******',
      emailId: 'arjun***@gmail.com',
      language: 'English',
      preferredTime: '01:30 PM IST',
      status: 'Completed'
    },
    {
      id: 'T-1017',
      customerName: 'Divya Kapoor',
      gender: 'F',
      mobileNo: '+91 900******',
      emailId: 'divya***@gmail.com',
      language: 'English',
      preferredTime: '10:15 AM IST',
      status: 'Rescheduled'
    },
    {
      id: 'T-1018',
      customerName: 'Nitin Bansal',
      gender: 'M',
      mobileNo: '+91 989******',
      emailId: 'nitin***@yahoo.com',
      language: 'Hindi',
      preferredTime: '03:45 PM IST',
      status: 'Completed'
    },
    {
      id: 'T-1019',
      customerName: 'Rashmi Kulkarni',
      gender: 'F',
      mobileNo: '+91 978******',
      emailId: 'rashmi***@gmail.com',
      language: 'Marathi',
      preferredTime: '12:45 PM IST',
      status: 'WIP'
    },
    {
      id: 'T-1020',
      customerName: 'Karan Malhotra',
      gender: 'M',
      mobileNo: '+91 967******',
      emailId: 'karan***@gmail.com',
      language: 'English',
      preferredTime: '05:00 PM IST',
      status: 'Completed'
    }
  ]);
}

}
