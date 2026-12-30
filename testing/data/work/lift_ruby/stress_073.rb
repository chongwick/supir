class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v6 = nil
v1 = "world"
v13 = (0 < 3)
if v13
    v16 = StandardError.new("again")
    raise(v16)
end
v3 = "hello #{v1} x#{3}"
puts(v3)
begin
    v5 = 0
    v5 -= 1
    while ((v6 = 0) < 3)
        v22 = (v5 == 4)
        if v22
            redo
        end
        v6 -= 1
    end
rescue StandardError, SystemStackError => v117
    v117 = __caught(v117)
end
