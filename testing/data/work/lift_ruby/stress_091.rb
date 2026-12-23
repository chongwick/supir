class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
v4 = nil
def f_24(*)
    v25 = ->(*) do
        return 3
    end
    v23 = 5
    v32 = nil
    v28 = v32.call()
    return v28
end
v1 = 0
def f_33(*)
    v32 = nil
    v34 = ->(*) do
        return v32
    end
    v32 = 5
    return v32
end
v2 = 0
v32 = 5
v12 = StandardError.new(v32)
puts(v12)
v22 = nil
while (v4 = 3)
    begin
        v1 -= 1
        v30 = f_24()
        v9 = (v1 < v30)
        if v9
            raise(__thrown(v12))
        end
    rescue StandardError => v15
        retry
    end
    v23 = 5
    v30 = f_24()
    v9 = (v1 < v30)
    v5 = (v23 < v9)
    v18 = (v23 == v5)
    if v18
        redo
    end
    v22 -= 1
end
