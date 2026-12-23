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
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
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
v20 = nil
v1 = 0
v3 = 0
while true
    break
    v13 = 2
    v21 = (v13 < (-5) rescue __php_op(:<, v13, (-5)))
    v21 = (v21 + 1 rescue __num(v21) + 1)
    v31 = v21
    break unless __js_true(v31)
    while true
    v33 = 3
    v40 = __append((v33 ||= []), 0)
    if __js_true(v40)
        break
        break
        v13 = 3
        return
        sw_35 = case v13
        when (v20 = (-5)) then 0
        else 1
        end
        while true
            if sw_35 <= 0
                nxt_2 = true
                break
            end
            if sw_35 <= 1
                brk_2 = true
                break
            end
            break
        end
        break if brk_2
        if nxt_2
            nxt_2 = false
            break
        end
    end
    begin
    rescue StandardError, SystemStackError => v52
        v52 = __caught(v52)
    end
    v42 = nil
    v1 = (v1 + v42 rescue __js_op(:+, v1, v42))
    break
    end
    if brk_2
        brk_2 = false
        break
    end
    (v3 = (v3 - 1 rescue __num(v3) - 1))
end
puts(v1)
