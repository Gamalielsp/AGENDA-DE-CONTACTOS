from pydantic import BaseModel, EmailStr
from typing import Literal

# Definimos un tipo que solo acepta exactamente estos tres textos
CategoriaTipo = Literal["personal", "trabajo", "familia"]

class ContactoBase(BaseModel):
    """
    Modelo base de un contacto.

    Este modelo contiene los campos que comparten tanto
    el contacto de entrada como el contacto de salida.
    
    Campos actualizados:
    - nombre: nombre del contacto
    - telefono: número telefónico
    - correo: correo electrónico validado como email
    - categoria: clasificación del contacto (personal, trabajo, familia)
    """
    nombre: str
    telefono: str
    correo: EmailStr
    categoria: CategoriaTipo  # <-- Agregamos el nuevo campo obligatorio y autovalidado


class ContactoCreate(ContactoBase):
    """
    Modelo para crear un contacto.

    En este caso hereda directamente de ContactoBase
    porque para crear un contacto se requieren exactamente
    esos cuatro campos (incluyendo la categoría).
    """
    pass


class Contacto(ContactoBase):
    """
    Modelo completo de contacto.

    Este ya incluye el id y representa la versión final
    del contacto dentro del sistema.
    """
    id: int