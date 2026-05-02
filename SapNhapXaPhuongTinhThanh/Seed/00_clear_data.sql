-- Clear old data before seeding
USE QLToTrinh;
GO

-- Delete in correct order (child first, then parent)
DELETE FROM TblWard;
GO

DELETE FROM TblProvince;
GO

-- Reset identity seeds
DBCC CHECKIDENT ('TblWard', RESEED, 0);
DBCC CHECKIDENT ('TblProvince', RESEED, 0);
GO

PRINT 'Data cleared successfully. Ready for seeding.';
GO
