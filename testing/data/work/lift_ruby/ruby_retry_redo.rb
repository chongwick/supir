v1 = 0
v2 = 0
while (v2 < 3)
    begin
        v1 += 1
        v9 = (v1 < 3)
        if v9
            v12 = StandardError.new("again")
            raise(v12)
        end
    rescue StandardError => v15
        retry
    end
    v18 = (v1 == 4)
    if v18
        redo
    end
    v2 += 1
end
puts(v1)
