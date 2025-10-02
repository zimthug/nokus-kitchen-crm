from typing import Dict, Type
from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession
from core.db import get_db


class RepositoryRegistry:
    _repositories: Dict[str, Type] = {}

    @classmethod
    def register(cls, name: str):
        def decorator(repo_class):
            cls._repositories[name] = repo_class
            return repo_class
        return decorator

    @classmethod
    def get(cls, name: str, db: AsyncSession = Depends(get_db)):
        repo_class = cls._repositories[name]
        return repo_class(db)


def get_repository(repo_name: str):
    def _get_repo(db: AsyncSession = Depends(get_db)):
        return RepositoryRegistry.get(repo_name, db)
    return _get_repo

# Example usage:
# @RepositoryRegistry.register("user")
# class UserRepository(...)
