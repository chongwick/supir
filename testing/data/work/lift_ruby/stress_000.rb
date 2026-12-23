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
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v11 = nil
v2 = nil
v1 = []
def gen_21(*)
    v23 = nil
    v25 = nil
    v28 = nil
end
while (!(v2 = 0).eql?(method(:gen_21)))
    break
    seq_scope ||= binding
v66 = __opaque(seq_scope, "BEGIN { }")
    v66 = (v66 + 1 rescue __num(v66) + 1)
    begin
        v52 = proc do |v53|
            next
            next
            v54 = __php_try(:*, v53, Float::NAN)
            next v54
            redo
        end
        return
        v9 = (v2 % 3 rescue __php_op(:%, v2, 3))
        sw_10 = case v9
        when (v11 = 0) then 0
        else 1
        end
        while true
            if sw_10 <= 0
                nxt_3 = true
                break
            end
            if sw_10 <= 1
                v37 = proc do |v38|
                    if v9
                        next v2
                    end
                    v58 = :ok?
                    puts(v58)
                    v59 = nil
                    v33 = (v59 << v38)
                end
                v15 = __append((v1 ||= []), v37)
            end
            break
        end
        if nxt_3
            nxt_3 = false
            next
        end
    rescue StandardError, SystemStackError => v74
        v74 = __caught(v74)
    end
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
puts(0)
