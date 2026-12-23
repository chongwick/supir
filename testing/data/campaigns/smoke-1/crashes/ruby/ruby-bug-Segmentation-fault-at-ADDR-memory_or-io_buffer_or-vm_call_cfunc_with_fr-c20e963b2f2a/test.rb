v1 = IO::Buffer::PAGE_SIZE
v2 = IO::Buffer.new(v1)
v5 = v2.slice(0, 8)
v6 = v2.free()
v8 = IO::Buffer.for("ABCDEFGH")
begin
    v10 = (v8 & v5)
rescue StandardError => v12
end
begin
    v14 = (v8 | v5)
rescue StandardError => v16
end
begin
    v18 = (v8 && v5)
rescue StandardError => v20
end
v8 = v8.dup()
begin
    v23 = v8.and!(v5)
rescue StandardError => v25
end
begin
    v27 = v8.or!(v5)
rescue StandardError => v29
end
begin
    v31 = v8.xor!(v5)
rescue StandardError => v33
end
