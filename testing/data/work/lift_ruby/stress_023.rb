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
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
v41 = nil
v34 = nil
v5 = [1, 2, 3, 4]
v6 = nil
v7 = nil
v8 = nil
v6, v7, *v8 = *v5
v7, v6 = *v5
v27 = (0 > 3)
puts(v27, v7, v8)
while __php_true(__php_try(:+, (v34 = []), (v41 = (v34 % 3 rescue __php_op(:%, v34, 3)))))
    v34 = (v34 + 1 rescue __num(v34) + 1)
    while true
        return
        return
        v33 = []
        puts(v33)
        v52 = nil
        break unless __js_true(v52)
        v22 = (0 == 2)
        if v22
            nxt_35 = true
            break
        else
            v12 = 0
            v31 = v12
            v12 = (v12 - 1 rescue __num(v12) - 1)
            if __js_true(v31)
                brk_35 = true
                break
            end
        end
        v17 = 0
        v17 = (v17 + 1 rescue __num(v17) + 1)
    end
    if brk_35
        brk_35 = false
        break
    end
    if nxt_35
        nxt_35 = false
        next
    end
    begin
        return
        sw_42 = case v41
        when 0 then 0
        else 1
        end
        while true
            if sw_42 <= 0
                nxt_35 = true
                break
                nxt_35 = true
                break
            end
            if sw_42 <= 1
                v33 = []
                v47 = __append((v33 ||= []), v34)
                nxt_35 = true
                break
            end
            break
        end
        if nxt_35
            nxt_35 = false
            next
        end
    rescue StandardError, SystemStackError => v49
        v49 = __caught(v49)
        redo
        break
    end
    v34 = (v34 + 1 rescue __num(v34) + 1)
end
