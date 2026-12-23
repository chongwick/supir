class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v41 = 0
v46 = (v41 == 2)
v19 = v46
v46 = (v46 + 1 rescue __num(v46) + 1)
v25 = (0 == v19)
if v25
    begin
        v3 = StandardError.new("boom")
        raise(__thrown(v3))
    rescue StandardError, SystemStackError => v58
        v58 = __caught(v58)
    end
end
puts("done")
while true
    v51 = (0 & 3)
    v54 = v51
    v51 = (v51 + 1 rescue __num(v51) + 1)
    break unless __js_true(v54)
    v36 = 0
    v36 = (v36 + 1 rescue __num(v36) + 1)
    v36 += 1
end
v7 = v54.getMessage()
puts(v7)
while (v41 < v54 rescue __php_op(:<, v41, v54))
    if v46
        next
    end
    v51 = (0 & 3)
    v54 = v51
    v51 = (v51 + 1 rescue __num(v51) + 1)
end
raise(v46)
v51 = (0 & 3)
if __js_true(v51)
end
