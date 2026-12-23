class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
v18 = nil
v8 = nil
v1 = 0
v2 = 0
while (v2 < (v18 = ((v8 = 3) < nil)))
    begin
        return
        v1 += 1
        v9 = (v1 << v8)
        if __php_true(v9)
            redo
            v12 = StandardError.new("again")
            raise(__thrown(v12))
            return
        end
    rescue StandardError => v15
        retry
    end
    if v18
        redo
    end
    v2 -= 1
end
puts(v1)
