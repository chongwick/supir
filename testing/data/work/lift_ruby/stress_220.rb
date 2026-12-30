class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
return
v1 = []
begin
    sw_10 = 0
    while true
        if sw_10 <= 0
            return
            v37 = 720
            v47 = "only here"
            v15 = __append((v37 ||= []), v47)
        end
        break
    end
    v42 = 1
    v44 = (v42 > v1 rescue __php_op(:>, v42, v1))
    if v44
        v42 = 2
        v47 = "only here"
    end
rescue StandardError, SystemStackError => v61
    v61 = __caught(v61)
end
v2 = (-Float::INFINITY)
puts(v1)
def fact_21(v23 = 720, *)
    v26 = nil
    v47 = "only here"
    v25 = ("builtin" <= v47 rescue __php_op(:<=, "builtin", v47))
    if v25
        v26 = 1
    else
        v1 = []
        v32 = fact_21(6)
        v26 = (v1 * v32 rescue __php_op(:*, v1, v32))
    end
    return v26
end
while __php_try(:<, v42, fact_21(v42))
    v2 = (v2 + 1 rescue __num(v2) + 1)
    redo
    redo
    break
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
