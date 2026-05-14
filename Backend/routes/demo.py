# main.py

from fastapi import FastAPI
from pydantic import BaseModel, Field
from typing import Optional

# Create FastAPI app
app = FastAPI()


#  Simple Pydantic Model


class Student(BaseModel):
    name: str
    age: int
    email: str


# API to create student
@app.post("/create-student")
def create_student(student: Student):
    return {
        "message": "Student created successfully",
        "student_data": student
    }



#  Access Individual Fields


@app.post("/student-name")
def get_student_name(student: Student):
    return {
        "student_name": student.name
    }



#  Optional Fields


class User(BaseModel):
    name: str
    age: int
    email: Optional[str] = None
    phone: Optional[str] = None


@app.post("/create-user")
def create_user(user: User):
    return {
        "message": "User created",
        "data": user
    }



#  Validation Using Field


class Product(BaseModel):
    name: str
    price: float = Field(gt=0)
    quantity: int = Field(ge=1)


@app.post("/create-product")
def create_product(product: Product):
    total = product.price * product.quantity

    return {
        "product_name": product.name,
        "total_price": total
    }



#  Nested Models


class Address(BaseModel):
    city: str
    state: str
    pincode: int


class Customer(BaseModel):
    name: str
    age: int
    address: Address


@app.post("/create-customer")
def create_customer(customer: Customer):
    return {
        "customer_name": customer.name,
        "city": customer.address.city
    }

#  Update Example


class UpdateStudent(BaseModel):
    name: Optional[str] = None
    age: Optional[int] = None


@app.put("/update-student")
def update_student(student: UpdateStudent):
    return {
        "message": "Student updated",
        "updated_data": student
    }