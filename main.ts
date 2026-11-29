import "@angular/compiler";
import "./style.css";
import { Component, signal } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import {
  FormGroup,
  FormControl,
  FormArray,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
const field = (v = "") => new FormControl(v, Validators.required);
const unit = (m = { name: "", lessons: [""] }) =>
  new FormGroup({
    name: field(m.name),
    lessons: new FormArray(m.lessons.map(field), Validators.required),
  });
@Component({
  selector: "course-app",
  imports: [ReactiveFormsModule],
  template: `
    <h1>Cursos</h1>
    <form [formGroup]="form" (ngSubmit)="save()">
      <label>Curso<input formControlName="name" /></label>
      @for (m of modules.controls; track m; let i = $index) {
        <label>Módulo<input [formControl]="m.controls.name" /></label>
        @for (l of m.controls.lessons.controls; track l; let j = $index) {
          <label>Aula<input [formControl]="l" /></label>
          <button type="button" (click)="m.controls.lessons.removeAt(j)">
            Excluir aula
          </button>
        }
        <button type="button" (click)="lesson(i)">Nova aula</button>
        <button type="button" (click)="modules.removeAt(i)">
          Excluir módulo
        </button>
      }
      <button type="button" (click)="add()">Novo módulo</button
      ><button [disabled]="form.invalid">Salvar</button>
    </form>
    @for (row of rows(); track row.id) {
      <article>
        <h2>{{ row.name }}</h2>
        <button (click)="edit(row)">Editar</button
        ><button (click)="remove(row.id)">Excluir</button>
      </article>
    }
  `,
})
class Courses {
  rows = signal<any[]>([]);
  id = 0;
  modules = new FormArray([unit()], Validators.required);
  form = new FormGroup({ name: field(), modules: this.modules });
  async ngOnInit() {
    this.rows.set(await (await fetch("/courses")).json());
  }
  lesson(i: number) {
    this.modules.at(i).controls.lessons.push(field());
  }
  add() {
    this.modules.push(unit());
  }
  edit(row: any) {
    this.id = row.id;
    this.form.controls.name.setValue(row.name);
    this.modules.clear();
    for (const m of row.modules) this.modules.push(unit(m));
  }
  async remove(id: number) {
    await fetch("/courses/" + id, { method: "DELETE" });
    await this.ngOnInit();
  }
  async save() {
    if (this.form.invalid) return;
    await fetch(this.id ? "/courses/" + this.id : "/courses", {
      method: this.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(this.form.value),
    });
    this.edit({ id: 0, name: "", modules: [{ name: "", lessons: [""] }] });
    await this.ngOnInit();
  }
}
bootstrapApplication(Courses);
