 --   id_client : number;
 --   client_name : string;
 --   birt_date : Date;
  --  isMarried : boolean;


insert into client(client_name, birt_date, "isMarried")
values 
('roxane', '2020-12-01', false),
('thierry', '1900-02-22', true),
('louis', '2025-11-25', true),
('yass', '2010-10-10',false);


--    id_sandwich : number;
--    sandwich_name : string;
--    isVegetarian : boolean;
--    expired_at : Date;

insert into sandwich(sandwich_name,"isVegetarian", expired_at )
values
('chess burger', false , '2025-12-10'),
('fish butrger', false , '2025-12-10'),
('veget burger', true , '2025-12-10');