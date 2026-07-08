"""
VoyageQuest – Base Schema Model.
Defines CamelModel to automatically generate camelCase aliases for serialization.
"""

from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class CamelModel(BaseModel):
    """
    Base Pydantic model that uses a camelCase alias generator.
    Allows parsing both snake_case and camelCase, and serializes to camelCase by default.
    """
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )
