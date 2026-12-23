v1 = IO::Buffer::PAGE_SIZE
v2 = IO::Buffer.new(v1)
v5 = v2.slice(0, 8)
v6 = v2.free()
begin
    v8 = IO::Buffer.for("ABCDEFGH")
    v14 = (v8 | v5)
rescue StandardError => v35
end
