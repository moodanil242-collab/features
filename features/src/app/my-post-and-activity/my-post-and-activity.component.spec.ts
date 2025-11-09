import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyPostAndActivityComponent } from './my-post-and-activity.component';

describe('MyPostAndActivityComponent', () => {
  let component: MyPostAndActivityComponent;
  let fixture: ComponentFixture<MyPostAndActivityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyPostAndActivityComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MyPostAndActivityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
